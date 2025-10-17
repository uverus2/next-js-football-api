export

start:
	@docker-compose -f docker-compose.yml up -d --build

down:
	@docker-compose down

down-with-volumes:
	@docker-compose down --volumes