
const errorHandling = async (err, req, res, next) => {
    if (err.name === "ValidationError") {
        let errors = {};
        Object.keys(err.errors).forEach((key) => {
            errors[key] = err.errors[key].message;
        });
        return res.status(400).json({ errors });
    }

    res.status(500).json({ message: "Something went wrong" });
}
module.exports = errorHandling
