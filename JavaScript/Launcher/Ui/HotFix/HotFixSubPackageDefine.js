"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SubPackageHttpData = exports.HttpSubPackageResult = exports.ResourcePackagePositionData = void 0;
const LauncherJson_1 = require("../../Json/LauncherJson");
class ResourcePackagePositionData
{
    constructor()
    {
        this.instanceId = 0;
        this.x = 0;
        this.y = 0;
        this.z = 0
    }
}
exports.ResourcePackagePositionData = ResourcePackagePositionData;
class HttpSubPackageResult extends LauncherJson_1.LauncherJsonObjBase
{
    constructor()
    {
        super(...arguments);
        this.code = 0;
        this.userId = 0;
        this.needConfirmQuestIdSet = void 0;
        this.finishQuestIdSet = void 0;
        this.currentBlockIdSet = void 0;
        this.mp4FinishQuestFlag = void 0;
        this.sex = 0;
        this.positions = void 0;
        this.curRecallId = 0
    }
}
exports.HttpSubPackageResult = HttpSubPackageResult;
class SubPackageHttpData
{
    constructor()
    {
        this.UserId = 0;
        this.NeedConfirmQuestIdSet = void 0;
        this.FinishQuestIdSet = void 0;
        this.CurrentBlockIdSet = void 0;
        this.Mp4FinishQuestFlag = void 0;
        this.Sex = 0;
        this.Positions = void 0;
        this.CurRecallId = 0
    }
}
exports.SubPackageHttpData = SubPackageHttpData;
//# sourceMappingURL=HotFixSubPackageDefine.js.map
