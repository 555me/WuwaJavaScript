"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InfoDisplayModel = void 0;
const ModelBase_1 = require("../../../../Core/Framework/ModelBase");
TimeOfDayDefine_1 = require("../../TimeOfDay/TimeOfDayDefine");
class InfoDisplayModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Fsi = 0;
        this.CurrentShowAttachmentType = "Image";
        this.Vsi = "";
        this.AnimName = "";
        this.CurrentSpineAtlasPath = "";
        this.CurrentSpineDataPath = "";
        this.Zky = [];
        this.e2y = -1
    }
    SetGroupInfo(t)
    {
        this.Zky = t;
        this.e2y = 0
    }
    ClearGroupInfo()
    {
        this.Zky = [];
        this.e2y = -1
    }
    IsInGroupMode()
    {
        return 0 < this.Zky.length
    }
    GetGroupPageCount()
    {
        return this.Zky.length
    }
    GetGroupPageIndex()
    {
        return this.e2y
    }
    GetGroupInfoIdByIndex(t)
    {
        return this.Zky[t]
    }
    SetGroupPageIndex(t)
    {
        var e = this.Zky[t];
        return void 0 !== e && (this.e2y = t; this.Fsi = e, !0)
    }
    GetCurrentShowAttachmentType()
    {
        return this.CurrentShowAttachmentType
    }
    SetCurrentShowAttachmentType(t)
    {
        this.CurrentShowAttachmentType = t
    }
    CurrentInformationId()
    {
        return this.Fsi
    }
    SetCurrentOpenInformationId(t)
    {
        this.Fsi = t
    }
    CurrentCurrentInformationTexture()
    {
        return this.Vsi
    }
    SetCurrentOpenInformationTexture(t)
    {
        this.Vsi = t
    }
    SetAnimName(t)
    {
        this.AnimName = t
    }
    GetAnimName()
    {
        return this.AnimName
    }
    GetCurrentShowSpineAtlasPath()
    {
        return this.CurrentSpineAtlasPath
    }
    SetCurrentShowSpineAtlasPath(t)
    {
        this.CurrentSpineAtlasPath = t
    }
    GetCurrentShowSpineDataPath()
    {
        return this.CurrentSpineDataPath
    }
    SetCurrentShowSpineDataPath(t)
    {
        this.CurrentSpineDataPath = t
    }
    static ConvertToHourMinuteString(t)
    {
        var e = Math.floor(t / TimeOfDayDefine_1.TOD_SECOND_PER_MINUTE);
        t = Math.floor(t - e * TimeOfDayDefine_1.TOD_SECOND_PER_MINUTE);
        return ("0" + e).slice(-2) + ":" + ("0" + t).slice(-2)
    }
}
exports.InfoDisplayModel = InfoDisplayModel;
//# sourceMappingURL=InfoDisplayModel.js.map
