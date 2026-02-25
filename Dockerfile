FROM node:24

USER node

WORKDIR /home/node/app

COPY . .

EXPOSE 3000

CMD ["tail", "-f", "/dev/null"]
