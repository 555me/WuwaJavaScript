"use strict";
var BaseAbilityComponent_1;
__decorate = this && this.__decorate || function (t, e, i, s)
{
    var n;
    a = arguments.length;
    o = a < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, i, s);
    else
        for (var r = t.length - 1; 0 <= r; r--)(n = t[r]) && (o = (a < 3 ? n(o) : 3 < a ? n(e, i, o) : n(e, i)) || o);
    return 3 < a && o && Object.defineProperty(e, i, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseAbilityComponent = exports.EBuffApplyType = exports.DEFAULT_SOURCE_SKILL_LEVEL_NOT_FOUND = exports.DEFAULT_SOURCE_SKILL_LEVEL = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil");
GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
CharacterNameDefines_1 = require("../../CharacterNameDefines");
class GameplayEventOnceTask
{
    constructor()
    {
        this.Qor = 0;
        this.B7 = void 0;
        this.bkr = void 0;
        this.szv = !1
    }
    StartTask(t, i, e)
    {
        this.Qor = t;
        this.bkr = e;
        this.B7 = (t, e) =>
        {
            this.EndTask(), i(t, e)
        }, e.AddGameplayEventListener(t; this.B7)
    }
    EndTask()
    {
        this.szv || (this.szv = !0; this.B7 && this.bkr?.RemoveGameplayEventListener(this.Qor; this.B7); this.bkr = void 0; this.B7 = void 0)
    }
}
exports.DEFAULT_SOURCE_SKILL_LEVEL = 1;
exports.DEFAULT_SOURCE_SKILL_LEVEL_NOT_FOUND = -1;
exports.EBuffApplyType = Protocol_1.Aki.Protocol.uFs;
let BaseAbilityComponent = BaseAbilityComponent_1 = class BaseAbilityComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.n$t = void 0;
        this.Pbr = void 0;
        this.Xte = void 0;
        this.xbr = "";
        this._7_ = () =>
        {
            this.RefreshMeshAnim()
        };
        this.vVs = void 0;
        this.GameplayEventCallbacks = new Map;
        this.SVs = (t, e) =>
        {
            var i = t?.TagId;
            if (void 0 !== i)
            {
                t = this.GameplayEventCallbacks.get(i);
                if (t)
                {
                    var s = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(i);
                    for (const n of [...t]) try
                    {
                        n(i, e)
                    }
                    catch (t)
                    {
                        t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Event", 29, "gameplayEvent事件回调执行异常", t, ["gameplayEvent", s], ["error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 29, "gameplayEvent事件回调执行异常", ["gameplayEvent", s], ["error", t])
                    }
                }
            }
        }
    }
    OnStart()
    {
        return this.n$t = this.Entity.GetComponent(1);
        this.Pbr = this.GetAbilitySystemComponent();
        this.Pbr.IsValid() ? (this.Pbr.SetComponentTickEnabled(!1); this.RefreshMeshAnim(); this.InitClass(); this.Xte = this.Entity.CheckGetComponent(227); this.vVs = this.CreateGameplayEventTask(this.SVs), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this._7_), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 20, "技能组件TsAbilityComponentInternal Add失败，AbilityComponent Start失败"), !1)
    }
    OnEnd()
    {
        return this.vVs && this.vVs.EndTask(), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this._7_), !0
    }
    OnClear()
    {
        return this.Pbr && (this.Pbr.K2_DestroyComponent(this.Pbr); this.Pbr = void 0), !0
    }
    OnTick(t)
    {
        this.Pbr.KuroTickComponentOutside(t * MathUtils_1.MathUtils.MillisecondToSecond * this.n$t.Owner.CustomTimeDilation)
    }
    RefreshMeshAnim()
    {
        var t;
        e = this.n$t.Owner;
        e instanceof UE.Character && (t = CharacterNameDefines_1.CharacterNameDefines.ABP_BASE, e.Mesh.GetLinkedAnimGraphInstanceByTag(t) ? this.Pbr.BP_InitAbilityActorInfo(t) : this.Pbr.BP_InitAbilityActorInfo(FNameUtil_1.FNameUtil.NONE))
    }
    GetAbilitySystemComponent()
    {}
    AddPerformanceTag(t)
    {
        this.xbr = t;
        this.Xte.AddTag(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t))
    }
    ClearLastPerformanceTag()
    {
        this.xbr && this.Xte.RemoveTag(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(this.xbr))
    }
    SendGameplayEventToActor(t; e = void 0)
    {
        UE.AbilitySystemBlueprintLibrary.SendGameplayEventToActor(this.n$t.Owner, t, e || BaseAbilityComponent_1.Bbr)
    }
    TryActivateAbilityByClass(t; e = !0)
    {
        return this.Pbr.TryActivateAbilityByClass(t, e)
    }
    GetCurrentWaitAndPlayedMontageCorrespondingGa()
    {
        return this.Pbr.LocalAnimMontageInfo.AnimatingAbility
    }
    GetAbility(t)
    {
        return this.Pbr.GetAbility(t)
    }
    ClearAbility(t)
    {
        this.Pbr.RemoveAbility(t)
    }
    GetAbilityScopeLockCount()
    {
        return this.Pbr.GetAbilityScopeLockCount()
    }
    InitClass()
    {
        BaseAbilityComponent_1.bbr || (BaseAbilityComponent_1.Bbr = new UE.GameplayEventData; BaseAbilityComponent_1.bbr = !0)
    }
    CreateGameplayEventTask(t)
    {
        var e = UE.AsyncTaskWaitGameplayEvent.ListenForGameplayEvent(this.Pbr);
        return e.EventReceived.Add(t), e
    }
    AddGameplayEventListener(e, i)
    {
        if (void 0 !== e && i)
        {
            let t = this.GameplayEventCallbacks.get(e);
            t || this.GameplayEventCallbacks.set(e; t = new Set), t.has(i) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 29, "重复添加回调函数", ["gameplayEvent", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e)], ["callbackName", i.name]) : t.add(i)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 29, "回调函数添加失败", ["gameplayEvent", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e)], ["callbackName", i?.name])
    }
    AddGameplayEventListenerOnce(t, e)
    {
        var i;
        if (void 0 !== t && e) return (i = new GameplayEventOnceTask).StartTask(t, e, this), i;
        Log_1.Log.CheckError() && Log_1.Log.Error("Character", 29, "回调函数添加失败", ["gameplayEvent", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t)], ["callbackName", e?.name])
    }
    RemoveGameplayEventListener(t, e)
    {
        t = this.GameplayEventCallbacks.get(t);
        t && t.delete(e)
    }
};
BaseAbilityComponent.Bbr = void 0;
BaseAbilityComponent.bbr = !1;
BaseAbilityComponent = BaseAbilityComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(19)], BaseAbilityComponent);
exports.BaseAbilityComponent = BaseAbilityComponent;
//# sourceMappingURL=BaseAbilityComponent.js.map
