"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ElementalCasketModel = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Global_1 = require("../../Global");
ModelManager_1 = require("../../Manager/ModelManager");
ElementalCasketDefine_1 = require("./ElementalCasketDefine");
class ElementalCasketModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Collision = void 0;
        this.ReactionManager = void 0;
        this.xRy = void 0;
        this.HoS = void 0;
        this.PlayerFieldElementalType = void 0;
        this.CoreOperating = !1;
        this.PlayerElementalCoreData = void 0;
        this.BRy = 0;
        this.FireElementalFieldBlockTarget = {
            IsBlockTarget: e => !!e?.IsValid() && e.GetCollisionObjectType() === QueryTypeDefine_1.KuroCollisionChannel.WorldStaticIgnoreBullet,
            TargetChannel: QueryTypeDefine_1.KuroCollisionChannel.WorldStaticIgnoreBullet
        };
        this.P0S = void 0;
        this.SceneItemFieldRenderMaskTimer = void 0;
        this.SceneItemFieldRenderMaskList = [];
        this.SceneItemFieldRenderMaskSlots = [];
        this.InternalElementalFieldActivatedControllers = void 0;
        this.InternalElementalFieldAllControllers = void 0;
        this.PlayerFieldSphere = void 0
    }
    get NeedPlayerDetectableSet()
    {
        return this.xRy || (this.xRy = new Set);
        this.xRy
    }
    get MonsterDetectableMap()
    {
        return this.HoS || (this.HoS = new Map);
        this.HoS
    }
    get ElementalFieldActivatedControllers()
    {
        return this.InternalElementalFieldActivatedControllers || (this.InternalElementalFieldActivatedControllers = new Set);
        this.InternalElementalFieldActivatedControllers
    }
    get ElementalFieldAllControllers()
    {
        return this.InternalElementalFieldAllControllers || (this.InternalElementalFieldAllControllers = new Set);
        this.InternalElementalFieldAllControllers
    }
    get FireFieldBlockRequestCount()
    {
        return this.BRy
    }
    get PlayerElementalFieldBlockHolders()
    {
        return this.P0S || (this.P0S = new Set);
        this.P0S
    }
    AddPlayerElementalFieldBlockHolder(e)
    {
        var t = this.PlayerElementalFieldBlockHolders;
        i = 0 === t.size;
        return t.add(e), i
    }
    RemovePlayerElementalFieldBlockHolder(e)
    {
        var t = this.P0S;
        return t?.delete(e) ? 0 === t.size : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "RemovePlayerElementalFieldBlockHolder: not found", ["entityId", e], ["all", t]), !1)
    }
    OnClear()
    {
        return this.qFt(), !0
    }
    OnLeaveLevel()
    {
        return this.qFt(), !0
    }
    RequestFireFieldBlock()
    {
        4 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(ElementalCasketDefine_1.ELEMENTAL_CASKET_DEBUG_KEY) && UE.KismetSystemLibrary.PrintString(Global_1.Global.BaseCharacter, "RequestFireFieldBlock before: " + this.BRy, !0, !0);
        this.BRy++
    }
    ReleaseFireFieldBlock()
    {
        4 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(ElementalCasketDefine_1.ELEMENTAL_CASKET_DEBUG_KEY) && UE.KismetSystemLibrary.PrintString(Global_1.Global.BaseCharacter, "RequestFireFieldBlock before: " + this.BRy, !0, !0), 0 < this.BRy ? this.BRy-- : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "ReleaseFireFieldBlock: FireFieldBlockRequestCount is 0, 有不成对的")
    }
    qFt()
    {
        this.Collision?.Clear();
        this.Collision = void 0;
        this.ReactionManager?.Clear();
        this.ReactionManager = void 0;
        this.BRy = 0;
        this.xRy?.clear();
        this.xRy = void 0;
        this.PlayerElementalCoreData = void 0;
        this.CoreOperating = !1;
        this.SceneItemFieldRenderMaskList.length = 0;
        this.SceneItemFieldRenderMaskSlots.length = 0;
        this.InternalElementalFieldActivatedControllers?.clear();
        this.InternalElementalFieldActivatedControllers = void 0;
        this.InternalElementalFieldAllControllers?.clear();
        this.InternalElementalFieldAllControllers = void 0;
        this.P0S?.clear();
        this.P0S = void 0;
        this.PlayerFieldSphere = void 0;
        this.PlayerFieldElementalType = void 0
    }
}
exports.ElementalCasketModel = ElementalCasketModel;
//# sourceMappingURL=ElementalCasketModel.js.map
