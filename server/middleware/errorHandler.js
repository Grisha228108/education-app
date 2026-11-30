const errorHandler = (error, _, res, next) => {
  console.log(error);

  res.status(500).send({
    message: 'Ошибка на сервере'
  })
};

module.exports = errorHandler;