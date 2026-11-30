import logging
import re

from fastapi import APIRouter, HTTPException, Path, status

from exceptions import BlockStorageError
from services.blocks import BlockService

SHORT_UUID_RE = re.compile(r'^[2-9A-HJ-NP-Za-km-z]{22}$')

class GetRouter:
    """Класс для управлением роутера для эндпоинта '/api/get'."""

    def __init__(
        self,
        service: BlockService
    ):
        self.router = APIRouter(prefix="/blocks", tags=["results"])
        self._setup_routes()
        self.logger = logging.getLogger(__name__)
        self.service = service

    def _setup_routes(self):
        """Устанавливает роутер для эндпоинта '/get'."""

        @self.router.post("/get/{short_uuid}")
        async def get_block(
            short_uuid: str = Path(pattern=SHORT_UUID_RE.pattern)):
            """Обрабатывает запросы, приходящие на эндпоинт /get."""
            try:

                block = await self.service.get_block(short_uuid)
                if not block:
                    raise HTTPException(
                        status_code=status.HTTP_404_NOT_FOUND,
                        detail='Блок не найден',
                    )
                block_ttl = (None if block.ttl is None
                            else block.ttl.strftime('%d.%m.%Y %H:%M'))
                return {
                    'text': block.text,
                    'ttl': block_ttl,
                    'views': block.views
                }
            except BlockStorageError as err:
                raise HTTPException(
                    status_code=500,
                    detail='Данные блока повреждены',
                ) from err


    async def _handle_result(self, data: dict) -> list:
        """Обрабатывает запрос на эндпоинт."""

        ...

    def get_router(self) -> APIRouter:
        """Получает и возвращает роутер."""

        return self.router
