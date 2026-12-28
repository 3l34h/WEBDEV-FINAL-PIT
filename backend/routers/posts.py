from fastapi import APIRouter, Depends
from sqlmodel import Session, select

from models import Posts, Users, Likes
from database import engine
from routers.auth import verify_token


router = APIRouter(prefix="/posts", tags=["posts"])


# display all posts
@router.get("/")
async def get_posts():
    with Session(engine) as session:
        statement = select(Posts, Users).join(
            Users, Posts.user_id == Users.id
        )

        results = session.exec(statement).all()

        posts = []

        for post, user in results:
            posts.append({
                "id": post.id,
                "content": post.content,
                "user_id": post.user_id,
                "name": user.name
            })

        return posts


# create a post
@router.post("/")
async def create_post(
    content: str,
    user_id: str = Depends(verify_token)
):
    with Session(engine) as session:
        new_post = Posts(
            content=content,
            user_id=int(user_id)
        )

        session.add(new_post)
        session.commit()
        session.refresh(new_post)

        return {
            "status": "success",
            "message": "Post created successfully",
            "data": new_post
        }


# like or unlike a post
@router.post("/{post_id}/like")
async def like_post(
    post_id: int,
    user_id: str = Depends(verify_token)
):
    with Session(engine) as session:
        post = session.get(Posts, post_id)

        if post is None:
            return {"status": "failed", "message": "Post not found"}

        statement = select(Likes).where(
            Likes.user_id == int(user_id)
        ).where(Likes.post_id == post_id)

        existing_like = session.exec(statement).first()

        if existing_like:
            session.delete(existing_like)
            session.commit()

            return {"status": "success", "message": "Post unliked"}

        new_like = Likes(
            user_id=int(user_id),
            post_id=post_id
        )

        session.add(new_like)
        session.commit()

        return {"status": "success", "message": "Post liked"}

# display posts liked by the logged-in user
@router.get("/liked")
async def get_liked_posts(
    user_id: str = Depends(verify_token)
):
    with Session(engine) as session:
        statement = select(Likes).where(
            Likes.user_id == int(user_id)
        )

        results = session.exec(statement).all()

        return [like.post_id for like in results]