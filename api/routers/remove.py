import logging

from fastapi import APIRouter, Path

from api.routers.get import SHORT_UUID_RE
from services.blocks import BlockService


class RemoveRouter:
    """Класс для управлением роутера для эндпоинта '/api/delete'."""

    def __init__(
        self,
        service: BlockService
    ):
        self.router = APIRouter(prefix="/blocks", tags=["results"])
        self._setup_routes()
        self.logger = logging.getLogger(__name__)
        self.service = service

    def _setup_routes(self):
        """Устанавливает роутер для эндпоинта '/delete'."""

        @self.router.post("/delete/{short_uuid}")
        async def remove_block(
            short_uuid: str = Path(pattern=SHORT_UUID_RE.pattern)):
            """Обрабатывает запросы, приходящие на эндпоинт /delete."""
            print(short_uuid)
            removed = await self.service.delete_block(short_uuid)
            return {'removed': removed}


    async def _handle_result(self, data: dict) -> list:
        """Обрабатывает запрос на эндпоинт."""

        ...

    def get_router(self) -> APIRouter:
        """Получает и возвращает роутер."""

        return self.router
