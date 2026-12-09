export interface Jogos {
    id: string,
    titulo: string,
    plataforma: string,
    genero: string,
    ano_lancamento: string
}

export interface UpdateJogos {
     titulo: string,
    plataforma: string,
    genero: string,
    ano_lancamento: string
}