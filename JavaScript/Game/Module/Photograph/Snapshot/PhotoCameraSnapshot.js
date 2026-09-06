"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraSnapshot = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../Manager/ConfigManager");
PhotoCharacterPart_1 = require("./PhotoCharacterPart");
PhotoEnvPart_1 = require("./PhotoEnvPart");
PhotoLensPart_1 = require("./PhotoLensPart");
PhotoOptionPart_1 = require("./PhotoOptionPart");
class PhotoCameraSnapshot
{
    constructor()
    {
        this.ModeId = 0;
        this.Lens = void 0;
        this.Options = void 0;
        this.Env = void 0;
        this.Character = void 0
    }
    static Create(o, t)
    {
        var r = new PhotoCameraSnapshot;
        return r.ModeId = o;
        r.Lens = 0 != (1 & t) ? new PhotoLensPart_1.PhotoLensPart : void 0;
        r.Options = 0 != (2 & t) ? new PhotoOptionPart_1.PhotoOptionPart : void 0;
        r.Env = 0 != (4 & t) ? new PhotoEnvPart_1.PhotoEnvPart : void 0;
        r.Character = 0 != (8 & t) ? new PhotoCharacterPart_1.PhotoCharacterPart : void 0, r
    }
    Capture()
    {
        this.Lens?.Capture();
        this.Options?.Capture();
        this.Env?.Capture();
        this.Character?.Capture()
    }
    Apply()
    {
        this.Env?.Apply();
        this.Character?.Apply()
    }
    GetPendingLens()
    {
        return this.Lens?.ToLensState()
    }
    SaveDataToProto()
    {
        var o = Protocol_1.Aki.Protocol.yOy.create();
        return o.lOy = this.ModeId;
        this.Lens?.SaveDataToProto(o);
        this.Options?.SaveDataToProto(o), Protocol_1.Aki.Protocol.SOy.create(
        {
            pOy: o
        })
    }
    static LoadDataFromProto(o)
    {
        var t;
        o = o?.pOy;
        if (o && !(o.zBc <= 0))
        {
            if (void 0 !== ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeTypeById(o.lOy)) return (t = this.Create(o.lOy, 3)).Lens?.LoadDataFromProto(o), t.Options?.LoadDataFromProto(o), t;
            Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "相机快照:存档里的模式Id在PhotoMode表里不存在,本次不还原", ["ModeId", o.lOy])
        }
    }
}
exports.PhotoCameraSnapshot = PhotoCameraSnapshot;
//# sourceMappingURL=PhotoCameraSnapshot.js.map
