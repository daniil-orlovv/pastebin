from dataclasses import dataclass
from datetime import datetime
import logging

from sqlalchemy import RowMapping

from exceptions import BlockStorageError
from repo.blocks import BlockRepository
from services.hash_gen import ShortUuidGenerator
from services.storage import Storage

@dataclass(frozen=True, slots=True)
class BlockData:
    """
        ---
    """

    uuid: str
    object_name: str
    text: str
    ttl: datetime
    views: int


class BlockService:
    """Бизнес-логика репозитория Block."""

    def __init__(self, repository: BlockRepository, storage: Storage,
                 short_uuid_gen: ShortUuidGenerator):
        self.repo = repository
        self.storage = storage
        self.short_uuid_gen = short_uuid_gen

        self._logger = logging.getLogger(__name__)

    async def get_block(self, short_uuid: str) -> BlockData | None:

        uuid = await self.short_uuid_gen.get_uuid(short_uuid)
        block = await self.repo.get(uuid)
        if not block:
            return None

        ttl = block.get('ttl')
        if ttl is not None and ttl <= datetime.now():
            return None

        block_data = await self.create_block_obj(block)
        await self.repo.add_one_view(uuid)

        return block_data

    async def create_block(self, text: str, ttl: datetime | None):
        """..."""

        uuid = await self.repo.create()
        short_uuid = await self.short_uuid_gen.get_short_id(uuid)

        obj_name = f'{short_uuid}.txt'
        result = await self.storage.upload(obj_name, text)

        if result:

            data = {
                'short_uuid': short_uuid,
                'object_name': obj_name,
                'ttl': ttl
            }
            await self.repo.update(uuid, data)
            return short_uuid

        else:

            await self.repo.remove(uuid)
            return None

    async def create_block_obj(self, block: RowMapping) -> BlockData:
        """Преобразует данные блока в объект BlockData."""

        object_name = block.get('object_name')
        if not object_name:
            self._logger.error('У блока нет object_name: %s', dict(block))
            raise BlockStorageError('У блока отсутствует object_name')
        text = await self.storage.get(object_name)

        block_data = BlockData(
            uuid=block.get('uuid', ''),
            object_name=block.get('object_name'),
            text=text,
            ttl=block.get('ttl', ''),
            views=block.get('views', 0)
        )

        return block_data





    def change_block(self):
        ...

    async def delete_block(self, short_uuid):

        block: BlockData | None = await self.get_block(short_uuid)
        if block:
            if block.uuid and block.object_name:
                removed_db = await self.repo.remove(block.uuid)
                removed_storage = await self.storage.remove(block.object_name)
                return bool(removed_db and removed_storage)
            else:
                return False
        else:
            return False

    async def remove_expired_blocks(self):

        list_blocks = await self.repo.get_blocks_with_expired_ttl()
        for block in list_blocks:
            await self.storage.remove(block)

        list_uuid_blocks = await self.repo.get_uuid_blocks_with_expired_ttl()
        for uuid_block in list_uuid_blocks:
            await self.repo.remove(uuid_block)


