const page = ({ params }: { params: { productId: string } }) => {

  const product = {
    name: "Sample Product",
  }

  return (
    <div>{product.name}</div>
  )
}
export default page