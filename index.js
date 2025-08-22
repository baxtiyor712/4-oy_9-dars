const express = require("express")
const cors = require("cors")
require("dotenv").config()
const { v4 } = require("uuid")
const bodyParser = require("body-parser")
const {read_file, write_file} = require("./fs/fileSysteam")

const app = express()
const PORT = process.env.PORT || 4000
app.use(cors())
app.set("view engine", "ejs")
app.use(bodyParser.urlencoded({ extended: true }))
app.use(express.static("public"))

// get
app.get("/get_all_products", (req, res) => {
  try {
    const products = read_file("products.json")

    res.render("index",{products})
  } catch (error) {
    console.error(error.message)
  }
});

// get one
app.get("/get_one_product/:id", (req, res) => {
  try {
    const {id} = req.params
    const products = read_file("products.json")

    const foundedProduct = products.find((item) => item.id === id)

    res.render("details", {foundedProduct})
  } catch (error) {
    console.error(error.message)
  }
});

// add
app.post("/add_product", (req, res) => {
  try {
    const {title, new_price, old_price} = req.body
    const products = read_file("products.json")

    products.push({
      id: v4(),
      title,
      new_price,
      old_price,
      imgUrl: "img/rasm.1.ini"
    })

    write_file("products.json", products)
    res.redirect("http://localhost:4001/get_all_products")
  } catch (error) {
    console.error(error.message)
  }
});

// update
app.post("/update_product/:id", (req, res) => {
  try {
    const {title, old_price, new_price} = req.body
     const products = read_file("products.json")

    products.forEach((item) => {
      if (item.id === req.params.id) {
        item.title = title ? title : item.title
        item.old_price = old_price ? old_price : item.old_price
        item.new_price = new_price ? new_price : item.new_price
      }
    })

    write_file("products.json", products)
   res.redirect("http://localhost:4001/get_all_products")
  } catch (error) {
    console.error(error.message)
  }
});

// delete
app.post("/delete_product/:id", (req, res) => {
  try {
    const products = read_file("products.json")

    products.forEach((item, idx) => {
      if (item.id === req.params.id) {
        products.splice(idx, 1)
      }
    })

    write_file("products.json", products)
   res.redirect("http://localhost:4001/get_all_products")
  } catch (error) {
    console.error(error.message)
  }
});

app.get("/", (req, res) => {
  res.json("bahtiyorning uyga vazifasi")
})


app.listen(PORT, () => {
  console.log(`Ishladi http://localhost:${PORT}/get_all_products`);
});
