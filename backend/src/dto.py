from fastapi.responses import JSONResponse
from fastapi.encoders import jsonable_encoder

def api_response(code: int, msg: str, err: str = None, data = None):
    response_json = {"code": code, "msg": msg, "err": err, "data": data}
    response = JSONResponse(status_code=code, content=jsonable_encoder(response_json))
    return response

class ApiException(Exception):
    def __init__(self, code: int, msg: str, err: str = None, data = None):
        self.code = code
        self.msg = msg
        self.err = err
        self.data = data
        super().__init__(msg)