#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, symbol_short, Env, String, Symbol, Vec};

#[contracttype]
#[derive(Clone, Debug)]
pub struct Comic {
    pub id: u64,
    pub title: String,
    pub last_read_chapter: u32,
    pub link: String,
    pub updated_at: u64,
}

const COMIC_LIST: Symbol = symbol_short!("COMICS");
const ONE_WEEK_IN_SECONDS: u64 = 604_800;

#[contract]
pub struct ComicBookmarkContract;

#[contractimpl]
impl ComicBookmarkContract {
    
    pub fn add_comic(env: Env, title: String, chapter: u32, link: String) -> String {
        let mut comics: Vec<Comic> = env.storage().instance().get(&COMIC_LIST).unwrap_or(Vec::new(&env));
        let new_comic = Comic {
            id: env.prng().gen::<u64>(),
            title,
            last_read_chapter: chapter,
            link,
            updated_at: env.ledger().timestamp(),
        };
        comics.push_back(new_comic);
        env.storage().instance().set(&COMIC_LIST, &comics);
        String::from_str(&env, "Success: Comic added!")
    }

    pub fn get_my_bookmarks(env: Env) -> Vec<Comic> {
        let comics: Vec<Comic> = env.storage().instance().get(&COMIC_LIST).unwrap_or(Vec::new(&env));
        let mut updated_list = Vec::new(&env);
        let now = env.ledger().timestamp();
        for i in 0..comics.len() {
            let mut comic = comics.get(i).unwrap();
            let diff = now - comic.updated_at;
            let weeks_passed = (diff / ONE_WEEK_IN_SECONDS) as u32;
            comic.last_read_chapter += weeks_passed;
            updated_list.push_back(comic);
        }
        updated_list
    }

    pub fn update_comic(env: Env, id: u64, new_title: String, new_chapter: u32, new_link: String) -> String {
        let mut comics: Vec<Comic> = env.storage().instance().get(&COMIC_LIST).unwrap_or(Vec::new(&env));
        for i in 0..comics.len() {
            let mut comic = comics.get(i).unwrap();
            if comic.id == id {
                comic.title = new_title;
                comic.last_read_chapter = new_chapter;
                comic.link = new_link;
                comic.updated_at = env.ledger().timestamp();
                comics.set(i, comic);
                env.storage().instance().set(&COMIC_LIST, &comics);
                return String::from_str(&env, "Success: Updated!");
            }
        }
        String::from_str(&env, "Error: Not Found")
    }

    pub fn delete_comic(env: Env, id: u64) -> String {
        let mut comics: Vec<Comic> = env.storage().instance().get(&COMIC_LIST).unwrap_or(Vec::new(&env));
        for i in 0..comics.len() {
            if comics.get(i).unwrap().id == id {
                comics.remove(i);
                env.storage().instance().set(&COMIC_LIST, &comics);
                return String::from_str(&env, "Success: Deleted!");
            }
        }
        String::from_str(&env, "Error: Not Found")
    }
}