const API = 'http://localhost:3001'

export async function getCollection(type:string) {
    const res = await fetch(`${API}/collection/${type}`)
    return res.json();
}

export async function getItem(type:string, slug:string) {
    const res = await fetch(`${API}/collection/${type}/${slug}`)
    return res.json();
}