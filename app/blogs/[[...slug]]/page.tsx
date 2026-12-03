interface Params {
    params: Promise<{
        slug: string[]
    }>
}

async function BlogsPage ({params}: Params){

    const {slug} = await params;

  return (
    <div>Blogs Page: {slug.join("/")}</div>
  )
}

export default BlogsPage