"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ElementalCasketController = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
RenderDataManager_1 = require("../../Render/Data/RenderDataManager");
ElementalCasketDefine_1 = require("./ElementalCasketDefine");
ElementalCasketHelper_1 = require("./ElementalCasketHelper");
MonsterElementalDetectable_1 = require("./ElementalField/Component/MonsterElementalDetectable");
ElementalFieldCollision_1 = require("./ElementalField/ElementalFieldCollision");
ElementalFieldReactionManager_1 = require("./ElementalField/Reaction/ElementalFieldReactionManager");
class ElementalCasketController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return Net_1.Net.Register(16457; this.bQy), Net_1.Net.Register(23469; this.PQy), Net_1.Net.Register(24500; this.DQy), Net_1.Net.Register(26444; this.AQy), !0
    }
    static OnClear()
    {
        return Net_1.Net.UnRegister(16457), Net_1.Net.UnRegister(23469), Net_1.Net.UnRegister(24500), Net_1.Net.UnRegister(26444);
        this.NoS(), !0
    }
    static OnLeaveLevel()
    {
        return this.NoS(), !0
    }
    static GetPlayerElementalCasketComponent()
    {
        var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        return ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(e)?.GetComponent(385)
    }
    static RequestAccessField(e, t, a)
    {
        var l;
        r = [];
        for (const n of t) n.Entity.GetComponent(387) && r.push(n);
        0 !== r.length && (t = r.map(e => MathUtils_1.MathUtils.NumberToLong(e.CreatureDataId)), e.Entity.GetComponent(0).IsPlayer() ? ((l = new Protocol_1.Aki.Protocol.lfy).S0y = t; l.SDs = a, Net_1.Net.Call(28980, l; e =>
        {})) : ((l = new Protocol_1.Aki.Protocol.afy).Ox0 = MathUtils_1.MathUtils.NumberToLong(e.CreatureDataId); l.S0y = t; l.SDs = a, Net_1.Net.Call(22166, l; e =>
        {})))
    }
    static RegisterMonsterDetectable(e)
    {
        var t;
        a = e.Id;
        l = ModelManager_1.ModelManager.ElementalCasketModel.MonsterDetectableMap;
        l.has(a) || (t = new MonsterElementalDetectable_1.MonsterElementalDetectable).Init(e) && l.set(a, t)
    }
    static UnRegisterMonsterDetectable(e)
    {
        var t = e.Id;
        a = ModelManager_1.ModelManager.ElementalCasketModel.MonsterDetectableMap;
        l = a.get(t);
        l && (l.Clear(e), a.delete(t))
    }
    static RegisterField(e, t)
    {
        e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
        e && e.Valid && this.Qfy().RegisterDetector(e, t)
    }
    static UnregisterField(e)
    {
        ModelManager_1.ModelManager.ElementalCasketModel.Collision?.UnregisterDetector(e)
    }
    static RegisterDetectable(e, t)
    {
        e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
        e && e.Valid && this.Qfy().RegisterDetectable(e, t)
    }
    static UnregisterDetectable(e)
    {
        ModelManager_1.ModelManager.ElementalCasketModel.Collision?.UnregisterDetectable(e)
    }
    static AddDetectableShape(e, t)
    {
        e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
        e && e.Valid && this.Qfy().AddDetectableShape(e, t)
    }
    static RemoveDetectableShape(e, t)
    {
        ModelManager_1.ModelManager.ElementalCasketModel.Collision?.RemoveDetectableShape(e, t)
    }
    static Qfy()
    {
        var e = ModelManager_1.ModelManager.ElementalCasketModel;
        return e.Collision || (e.Collision = new ElementalFieldCollision_1.ElementalFieldCollision(this.Xfy; this.Yfy)), e.Collision
    }
    static SetFieldReactions(e, t)
    {
        var a = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
        a && a.Valid && (this.rIy().SetFieldReactions(e, t); t = ModelManager_1.ModelManager.ElementalCasketModel.Collision) && ModelManager_1.ModelManager.ElementalCasketModel.ReactionManager.TryExecuteEnter(a; t.GetOverlappingTargetList(e))
    }
    static ClearFieldReactions(e)
    {
        ModelManager_1.ModelManager.ElementalCasketModel.ReactionManager?.ClearFieldReactions(e)
    }
    static StartImmuneFieldReaction(e)
    {
        ModelManager_1.ModelManager.ElementalCasketModel.ReactionManager?.StartImmuneReaction(e)
    }
    static StopImmuneFieldReaction(e)
    {
        ModelManager_1.ModelManager.ElementalCasketModel.ReactionManager?.StopImmuneReaction(e)
    }
    static * GetOverlappingFieldList(e)
    {
        var t = ModelManager_1.ModelManager.ElementalCasketModel.Collision;
        t && (yield* t.GetOverlappingFieldList(e))
    }
    static rIy()
    {
        var e = ModelManager_1.ModelManager.ElementalCasketModel;
        return e.ReactionManager || (e.ReactionManager = new ElementalFieldReactionManager_1.ElementalFieldReactionManager), e.ReactionManager
    }
    static RegisterFieldNeedPlayerDetectable(e)
    {
        var t = ModelManager_1.ModelManager.ElementalCasketModel.NeedPlayerDetectableSet.size;
        e = (ModelManager_1.ModelManager.ElementalCasketModel.NeedPlayerDetectableSet.add(e), ModelManager_1.ModelManager.ElementalCasketModel.NeedPlayerDetectableSet.size);
        0 === t && 1 === e && (t = this.GetPlayerElementalCasketComponent()) && t.AddAbilities([3])
    }
    static UnregisterFieldNeedPlayerDetectable(e)
    {
        var t = ModelManager_1.ModelManager.ElementalCasketModel.NeedPlayerDetectableSet.size;
        e = (ModelManager_1.ModelManager.ElementalCasketModel.NeedPlayerDetectableSet.delete(e), ModelManager_1.ModelManager.ElementalCasketModel.NeedPlayerDetectableSet.size);
        1 === t && 0 === e && (t = this.GetPlayerElementalCasketComponent()) && t.RemoveAbilities([3])
    }
    static jWy(e, t)
    {
        ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData = ElementalCasketHelper_1.ElementalCasketHelper.CreateElementalCoreData(e, t)
    }
    static UQy(a, e, t; l = void 0)
    {
        ModelManager_1.ModelManager.ElementalCasketModel.CoreOperating = !0, a?.SetRequesting(!0);
        var r = new Protocol_1.Aki.Protocol.a5y;
        r.d5y = MathUtils_1.MathUtils.NumberToLong(e);
        r.c5y = t, Net_1.Net.Call(25170, r; e =>
        {
            var t = !!e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs;
            t ? this.jWy(e.m5y, e.g5y ?? void 0) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 49, "请求交互核心底座时失败"), l?.(t);
            ModelManager_1.ModelManager.ElementalCasketModel.CoreOperating = !1, a?.SetRequesting(!1)
        })
    }
    static StartInteractCoreFoundation(e, t)
    {
        const a = e.GetComponent(394);
        if (!e.IsInit || !a || a.IsOperating()) return Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 49, "交互失败，获取核心时底座不存在核心或操作中"), !1;
        const l = this.GetPlayerElementalCasketComponent();
        if (!l) return !1;
        if (l.IsCoreBusy() || ModelManager_1.ModelManager.ElementalCasketModel.CoreOperating) return Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 49, "交互失败，正处于交互途中"), !1;
        const r = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e.Id);
        var e = ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData;
        n = void 0 !== e;
        i = a.HasElementalCore();
        return !(!n && !i || (n && !i ? e.ElementalType !== a.GetElementalType() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 49, "归还核心时属性不匹配"), 1) : (this.UQy(a, r.CreatureDataId, !1; e =>
        {
            e && l.ReturnElementalCore(r), t.Callback.Broadcast(e)
        }), 0) : (n ? this.PlayerResetElementalCore(e =>
        {
            e ? this.OHy(a, r, t) : t.Callback.Broadcast(!1)
        }) : this.OHy(a, r, t), 0)))
    }
    static OHy(e, t, a)
    {
        this.UQy(e, t.CreatureDataId, !0; e =>
        {
            e && this.GetPlayerElementalCasketComponent()?.RefreshElementalCore(1), a.Callback.Broadcast(e)
        })
    }
    static PlayerResetElementalCore(t = void 0)
    {
        var e;
        a = ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData;
        a ? (a = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(a.FoundationPbDataId))?.Valid ? (e = a.Entity.GetComponent(394); this.UQy(e, a.CreatureDataId, !1; e =>
        {
            this.GetPlayerElementalCasketComponent()?.TryRefreshElementalCorePassively(), t?.(!0)
        })) : t?.(!1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 49, "重置核心时玩家不存在数据"), t?.(!1))
    }
    static RegisterSceneItemFieldRenderMask(e)
    {
        var t = ModelManager_1.ModelManager.ElementalCasketModel;
        a = t.SceneItemFieldRenderMaskList;
        a.includes(e) || (a.push(e), t.SceneItemFieldRenderMaskTimer) || (t.SceneItemFieldRenderMaskTimer = TimerSystem_1.TimerSystem.Forever(this.VoS, ElementalCasketDefine_1.SCENE_ITEM_FIELD_RENDER_MASK_INTERVAL_MS, 1, void 0, "ElementalCasketController.SceneItemFieldRenderMask"))
    }
    static UnregisterSceneItemFieldRenderMask(e)
    {
        var t = ModelManager_1.ModelManager.ElementalCasketModel.SceneItemFieldRenderMaskList;
        e = t.indexOf(e);
        e < 0 || (t.splice(e, 1); this.VoS(); 0 === t.length && this.NoS())
    }
    static NoS()
    {
        var e = ModelManager_1.ModelManager.ElementalCasketModel;
        e.SceneItemFieldRenderMaskTimer && (TimerSystem_1.TimerSystem.Remove(e.SceneItemFieldRenderMaskTimer); e.SceneItemFieldRenderMaskTimer = void 0)
    }
    static PlayerElementalFieldBurst()
    {
        var e = ModelManager_1.ModelManager.ElementalCasketModel.Collision;
        if (e)
        {
            var t = this.GetPlayerElementalCasketComponent();
            if (t && !t.FieldOpened)
            {
                var a = t.FieldElementType;
                if (void 0 !== a)
                {
                    var l = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
                    if (l)
                    {
                        var r;
                        n = [];
                        l = (ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(l, ElementalCasketDefine_1.PLAYER_ELEMENTAL_FIELD_BURST, 15, n), t.Entity.Id);
                        t = t.GetCurrentFieldReactions();
                        i = this.rIy();
                        i.SetFieldReactions(l, t);
                        for (const o of n) o?.IsInit && (r = o.Entity.GetComponent(387)) && r.GetElementalType() === a && (r = o.Id; r = e.GetDetectable(r)) && i.TryExecuteEnter(o, [r]);
                        i.ClearFieldReactions(l)
                    }
                }
            }
        }
    }
}
exports.ElementalCasketController = ElementalCasketController, (_a = ElementalCasketController).bQy = e =>
{
    e = e.cfy;
    let t = void 0;
    StringUtils_1.StringUtils.IsBlank(e) || (t = e);
    ModelManager_1.ModelManager.ElementalCasketModel.PlayerFieldElementalType = t;
    _a.GetPlayerElementalCasketComponent()?.RefreshPlayerFieldType()
};
ElementalCasketController.PQy = e =>
{
    var t = MathUtils_1.MathUtils.LongToNumber(e.Ox0);
    t = ModelManager_1.ModelManager.CreatureModel.GetEntity(t);
    t && t.Valid ? t.Entity.GetComponent(386)?.UpdateFieldOpened(e.tWn) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 49, "开关实体元素领域能力时，实体无效")
};
ElementalCasketController.Xfy = (e, t) =>
{
    ModelManager_1.ModelManager.ElementalCasketModel.ReactionManager?.TryExecuteEnter(e, t)
};
ElementalCasketController.Yfy = (e, t) =>
{
    ModelManager_1.ModelManager.ElementalCasketModel.ReactionManager?.TryExecuteLeave(e, t)
};
ElementalCasketController.DQy = e =>
{
    _a.jWy(e.m5y, e.g5y ?? void 0);
    e = _a.GetPlayerElementalCasketComponent();
    e && !ModelManager_1.ModelManager.ElementalCasketModel.CoreOperating && e.TryRefreshElementalCorePassively(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnElementalFoundationCoreChanged)
};
ElementalCasketController.AQy = e =>
{
    var t;
    a = e.wDs;
    0 !== a && (a = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(a))?.Valid && (t = a.Entity.GetComponent(394)) && (a = e.f5y ? e.g5y ?? void 0 : void 0, t.OnServerCoreChanged(a), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnElementalFoundationCoreChanged))
};
ElementalCasketController.VoS = () =>
{
    var t = RenderDataManager_1.RenderDataManager.Get().GetSceneInteractionMaterialParameterCollection();
    if (t?.IsValid())
    {
        var e = ModelManager_1.ModelManager.ElementalCasketModel;
        a = e.SceneItemFieldRenderMaskList;
        l = e.SceneItemFieldRenderMaskSlots;
        for (let e = 0; e < ElementalCasketDefine_1.SCENE_ITEM_FIELD_RENDER_MASK_MAX_COUNT; e++)
        {
            var r = a[e];
            n = void 0 === r ? void 0 : ModelManager_1.ModelManager.CreatureModel.GetEntityById(r)?.Entity?.GetComponent(386)?.GetSnapshot();
            n = n?.Enabled && 2 === n.ShapeType ? n : void 0;
            r = n ? r : void 0;
            i = l[e] !== r;
            l[e] = r, n ? (i && (UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.World, t, FNameUtil_1.FNameUtil.GetDynamicFName(ElementalCasketDefine_1.sceneItemFieldRadiusKeys[e]), n.SphereRadius), UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.World, t, FNameUtil_1.FNameUtil.GetDynamicFName(ElementalCasketDefine_1.sceneItemFieldOpenedKeys[e]), 1)), UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.World, t, FNameUtil_1.FNameUtil.GetDynamicFName(ElementalCasketDefine_1.sceneItemFieldLocationKeys[e]), UE.KismetMathLibrary.Conv_VectorDoubleToLinearColor(n.Center))) : i && UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.World, t, FNameUtil_1.FNameUtil.GetDynamicFName(ElementalCasketDefine_1.sceneItemFieldOpenedKeys[e]), 0)
        }
    }
};
//# sourceMappingURL=ElementalCasketController.js.map
