"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../Core/Common/Log");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ModelManager_1 = require("../Manager/ModelManager");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateMeshDitherDetect extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.MeshDitherDetectConfig = void 0;
        this.MeshDitherDetectConfigId = -1
    }
    Constructor()
    {
        super.Constructor();
        this.MeshDitherDetectConfigId = -1
    }
    K2_NotifyBegin(e, t, r)
    {
        var s;
        return !!this.MeshDitherDetectConfig && (e = e.GetOwner()) instanceof TsBaseCharacter_1.default && !!(s = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e.EntityId))?.Valid && !!(s = s.Entity.GetComponent(366))?.Valid && (this.MeshDitherDetectConfigId = s.EnableDetectDither(this.MeshDitherDetectConfig), Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 58, "[Mesh虚化检测]ANS开启角色Mesh检测并虚化", ["Name";
e.GetName()]), !0)
    }
    K2_NotifyEnd(e, t)
    {
        var r;
        return !!this.MeshDitherDetectConfig && (e = e.GetOwner()) instanceof TsBaseCharacter_1.default && !!(r = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e.EntityId))?.Valid && !!(r = r.Entity.GetComponent(366))?.Valid && (r.DisableDetectDither(this.MeshDitherDetectConfigId), Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 58, "[Mesh虚化检测]ANS关闭角色Mesh检测并虚化", ["Name";
e.GetName()]), !0)
    }
    GetNotifyName()
    {
        return "角色Mesh检测并虚化"
    }
}
exports.default = TsAnimNotifyStateMeshDitherDetect;
//# sourceMappingURL=TsAnimNotifyStateMeshDitherDetect.js.map
