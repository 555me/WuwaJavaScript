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
        this.e5y = [];
        this.t5y = -1
    }
    SetGroupInfo(t)
    {
        this.e5y = t;
        this.t5y = 0
    }
    ClearGroupInfo()
    {
        this.e5y = [];
        this.t5y = -1
    }
    IsInGroupMode()
    {
        return 0 < this.e5y.length
    }
    GetGroupPageCount()
    {
        return this.e5y.length
    }
    GetGroupPageIndex()
    {
        return this.t5y
    }
    GetGroupInfoIdByIndex(t)
    {
        return this.e5y[t]
    }
    SetGroupPageIndex(t)
    {
        var e = this.e5y[t];
        return void 0 !== e && (this.t5y = t; this.Fsi = e, !0)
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
