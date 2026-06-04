import { Elysia } from 'elysia'
import { cors } from '@elysiajs/cors'
import matter from 'gray-matter'
import { readdir, readFile } from 'fs/promises'
import { join } from 'path'

const SHELF_PATH = join(process.cwd(), '../shelf-data');

const app = new Elysia()
    .use(cors())
    .get('/', () => ({ status: 'Shelf is running' }))
    .get('/collection/:type', async ({ params }) => {
        const dir = join(SHELF_PATH, params.type)
        const files = await readdir(dir)
        const items = await Promise.all(
            files
                .filter(f => f.endsWith('.md'))
                .map(async (file) => {
                    const raw = await readFile(join(dir, file), 'utf-8')
                    const { data } = matter(raw)
                    return { slug: file.replace('.md', ''), ...data }
                })
        )
        return items
    })
    .get('/item/:type/:slug', async ({params}) => {
        const filePath = join(SHELF_PATH, params.type, `${params.slug}.md`)
        const raw = await readFile(filePath, 'utf-8')
        const {data, content} = matter(raw)
        return {slug: params.slug, ...data, content}
    })
    .listen(3001)

console.log('Shelf API running at http://localhost:3001')