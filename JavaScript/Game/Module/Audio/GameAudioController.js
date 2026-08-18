"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameAudioController = exports.CHECK_TIME_OUT_COOLDOWN_RECORD = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
RoleMorphAudioRulesAll_1 = require("../../../Core/Define/ConfigQuery/RoleMorphAudioRulesAll");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
StateRef_1 = require("../../../Core/Utils/Audio/StateRef");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
LevelPlayDefine_1 = require("../LevelPlay/LevelPlayDefine");
RoleAudioVolumeInfo_1 = require("./RoleAudioVolumeInfo");
LEAVE_BATTLE_DELAY_MS = (exports.CHECK_TIME_OUT_COOLDOWN_RECORD = 2e4, 1e3);
SPECIAL_JINXI_OPEN_BOX_COUNTRY_ID = 1;
JINZHOU_AREA_LEVEL = 2;
MAX_CHECK_AREA_FATHER_DEPTH = 10;
monsterMatchTypeLevel = {
    [0]: 1,
    1: 2,
    2: 3,
    3: 4,
    4: 2
};
monsterMatchTypeState = {
    [0]: "small",
    1: "medium",
    2: "elite",
    3: "boss_common",
    4: "elite"
};
class EnvironmentCache
{
    constructor()
    {
        this.StateEvent = "";
        this.StateEvent_MusicCompatible = "";
        this.DynamicReverbRtpc1 = 0;
        this.DynamicReverbRtpc2 = 0;
        this.DynamicReverbEnabled = !1
    }
}
class GameAudioController extends ControllerBase_1.ControllerBase
{
    static UpdatePlayerLocation(e)
    {
        this.Nme = e;
        e = this.Nme.ToUeVector();
        this.xin(e);
        this.$Tn(e);
        this.kWe(e), 10 < Math.abs(this.e5f - e.Z) && (this.e5f = e.Z, AudioSystem_1.AudioSystem.SetRtpcValue("player_z", e.Z))
    }
    static OnInit()
    {
        return ModelManager_1.ModelManager.AreaModel?.AreaInfo && this.Hje(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PauseGame; this.LZe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AfterLoadMap; this.k2a), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading; this.FWe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ClearWorld; this.uMe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportComplete; this.Ilt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeatherChange; this.dIe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeArea; this.Hje), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInstanceChange; this.jUc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this._7_), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAggroAdd; this.zwa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAggroRemoved; this.Jwa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkEnd; this.hWe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharOnRoleDead; this.pr1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLevelPlayStateNotify; this.Fpi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterLevelPlayNotify; this.Hpi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveLevelPlayNotify; this.jpi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart; this.OnTeleportStart), Net_1.Net.Register(20805, GameAudioController.UUn);
        this.bQc.Init();
        this.xq1(), !0
    }
    static OnTick(e)
    {
        this.mie += e;
        this.mie > exports.CHECK_TIME_OUT_COOLDOWN_RECORD && (this.mie = 0, ModelManager_1.ModelManager.GameAudioModel?.CheckTimeOutCooldownRecords());
        this.bQc.Update()
    }
    static OnClear()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PauseGame; this.LZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AfterLoadMap; this.k2a), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading; this.FWe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ClearWorld; this.uMe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete; this.Ilt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeatherChange; this.dIe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeArea; this.Hje), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInstanceChange; this.jUc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAggroAdd; this.zwa), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAggroRemoved; this.Jwa), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkEnd; this.hWe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharOnRoleDead; this.pr1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLevelPlayStateNotify; this.Fpi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterLevelPlayNotify; this.Hpi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveLevelPlayNotify; this.jpi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart; this.OnTeleportStart), Net_1.Net.UnRegister(20805);
        this.bQc.Clear(), !0
    }
    static jBv()
    {
        var o = ModelManager_1.ModelManager.AreaModel.AreaInfo;
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[Game.World] CheckIsInJinZhou", ["AreaId", o.AreaId], ["AreaLevel", o.Level], ["AreaStateId", o.StateId], ["AreaFather", o.Father]); o.Level === JINZHOU_AREA_LEVEL) return o.StateId === SPECIAL_JINXI_OPEN_BOX_COUNTRY_ID;
        var i = ConfigManager_1.ConfigManager.AreaConfig;
        if (i)
        {
            let t = o.Father;
            for (let e = 0; e < MAX_CHECK_AREA_FATHER_DEPTH; e++)
            {
                if (0 === t || 1 === t) return !1;
                var a = i.GetAreaInfo(t);
                if (!a) return Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 43, "[Game.World] CheckIsInJinZhou 找不到父级区域配置", ["CurAreaId", o.AreaId], ["ParentId", t]), !1;
                if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[Game.World] CheckIsInJinZhou", ["parentAreaId", a.AreaId], ["parentAreaLevel", a.Level], ["parentAreaStateId", a.StateId], ["parentAreaFather", a.Father]); a.Level === JINZHOU_AREA_LEVEL) return a.StateId === SPECIAL_JINXI_OPEN_BOX_COUNTRY_ID;
                t = a.Father
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 43, "[Game.World] CheckIsInJinZhou 沿Father链查找一级区域超过最大层级，请检查区域配置", ["AreaId", o.AreaId], ["MaxDepth", MAX_CHECK_AREA_FATHER_DEPTH])
        }
        return !1
    }
    static zUn()
    {
        switch (ModelManager_1.ModelManager.WeatherModel?.GetCurrentWeatherType())
        {
            case 1:
                this.ZUn.State = "sunny";
                break;
            case 2:
                this.ZUn.State = "cloudy";
                break;
            case 3:
                this.ZUn.State = "rainy";
                break;
            case 4:
                this.ZUn.State = "thunder_rain";
                break;
            case 5:
                this.ZUn.State = "snowy";
                break;
            default:
                this.ZUn.State = "none"
        }
    }
    static xin(e)
    {
        var t = UE.KuroAudioStatics.GetAudioEnvironmentSubsystem(Info_1.Info.World);
        t?.IsValid() ? (t = t.GetEnvironmentInfo(e.op_ToVector())).StateEvent !== this.YTn.StateEvent && (this.YTn.StateEvent = t.StateEvent, (e = t.StateEvent || this.HWe?.ResetEvent) ? (AudioSystem_1.AudioSystem.PostEvent(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 57, "[Game.Environment] PostEvent", ["Event", e])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 57, "[Game.Environment] 当前地图未配置重置音频事件")) : Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 57, "[Game.Controller] AudioEnvironmentSubsystem 无效")
    }
    static $Tn(e)
    {
        var t = UE.KuroAudioStatics.GetAudioEnvironmentSubsystem(Info_1.Info.World);
        t?.IsValid() ? (t = t.GetEnvironmentInfo_MusicCompatible(e.op_ToVector())).StateEvent !== this.YTn.StateEvent_MusicCompatible && (this.YTn.StateEvent_MusicCompatible = t.StateEvent, (e = t.StateEvent || this.HWe?.MusicResetEvent) ? (AudioSystem_1.AudioSystem.PostEvent(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 57, "[Game.Environment] PostEvent", ["Event", e])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 57, "[Game.Environment] 当前地图未配置重置音频事件")) : Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 57, "[Game.Controller] AudioEnvironmentSubsystem 无效")
    }
    static kWe(e)
    {
        var t = UE.KuroAudioStatics.GetAudioEnvironmentSubsystem(Info_1.Info.World);
        if (t?.IsValid())
        {
            var o, i, a, n;
            r = t.GetEnvironmentStates(e.op_ToVector());
            for ([o, i] of this.VWe.entries())
            {
                var _ = r.Get(o);
                _ ? (r.Remove(o), _ !== i && (this.VWe.set(o, _), UE.KuroAudioStatics.SetState(o, _), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 57, "[Game.Environment] SetState", ["Group", o], ["State", _])) : (this.VWe.delete(o), UE.KuroAudioStatics.SetState(o, "none"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 57, "[Game.Environment] SetState", ["Group", o], ["State", "none"]))
            }
            for (let e = 0; e < r.GetMaxIndex(); e++) r.IsValidIndex(e) && (a = r.GetKey(e); n = r.Get(a)) && (this.VWe.set(a, n), UE.KuroAudioStatics.SetState(a, n), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 57, "[Game.Environment] SetState", ["Group", a], ["State", n])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 57, "[Game.Controller] AudioEnvironmentSubsystem 无效")
    }
    static UpdateAudioState(e)
    {
        for (const t of e) t.Y4n ? UE.KuroAudioStatics.SetState(t.USs, t.Y4n) : UE.KuroAudioStatics.SetState(t.USs, "none")
    }
    static UpdateAudioStatebyClient(e)
    {
        e.Group && UE.KuroAudioStatics.SetState(e.Group, e.State)
    }
    static UpdateLoadingType(e)
    {
        if (this.Ltl !== e)
        {
            var t = this.Ltl;
            if (void 0 !== (this.Ltl = e)) switch (e)
            {
                case 1:
                    AudioSystem_1.AudioSystem.SetState("loading", "default");
                    break;
                case 2:
                case 3:
                    AudioSystem_1.AudioSystem.SetState("loading", "fade");
                    break;
                case 4:
                    AudioSystem_1.AudioSystem.SetState("loading", "seamless");
                    break;
                case 5:
                case 0:
                    AudioSystem_1.AudioSystem.SetState("loading", "none");
                    break;
                default:
                    AudioSystem_1.AudioSystem.SetState("loading", "others")
            }
            else AudioSystem_1.AudioSystem.SetState("loading", "none");
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[Game.Audio] UpdateLoadingType", ["NowType";
this.Ltl], ["LastType", t])
        }
    }
    static UpdateLoadingTypeFromTransitionOption(e)
    {
        let t = 1;
        if (void 0 === e || void 0 === e.p5n) t = 1;
        else switch (e.p5n)
        {
            case Protocol_1.Aki.Protocol.p5n.Proto_PlayMp4:
                t = 5;
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_CenterText:
                t = 0;
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_Seamless:
                t = 4;
                break;
            default:
                t = 1
        }
        this.UpdateLoadingType(t)
    }
    static GetAkComponent(e, t)
    {
        if (e.IsA(UE.TsBaseCharacter_C.StaticClass()))
        {
            var o = e.CharacterActorComponent?.Entity?.GetComponent(57);
            if (o?.Valid) return o.GetAkComponent(t)
        }
        if (e.IsA(UE.TsUiSceneRoleActor_C.StaticClass()))
        {
            o = AudioSystem_1.AudioSystem.GetAkComponent(e,
            {
                SocketName: t,
                OnCreated: e =>
                {
                    AudioSystem_1.AudioSystem.SetSwitch("actor_ui_switch", "sys_ui", e)
                }
            });
            if (o) return o
        }
        if (e.IsA(UE.Actor.StaticClass()))
        {
            o = AudioSystem_1.AudioSystem.GetAkComponent(e,
            {
                SocketName: t,
                OnCreated: e =>
                {
                    this.SetRolePriority(0, e)
                }
            });
            if (o) return o
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 43, "[Game.Audio] GetAkComponent 失败", ["Owner";
e.GetName()], ["Socket", t], ["Class";
e.GetClass().GetName()])
    }
    static SetRolePriority(e, t)
    {
        let o = 0;
        i = "p1";
        a = "";
        switch (e)
        {
            case 0:
                o = 1;
                i = "p1";
                a = "当前控制";
                break;
            case 1:
                o = .5;
                i = "p3";
                a = "后台控制";
                break;
            case 2:
                o = 0;
                i = "p3";
                a = "其他归属"
        }
        AudioSystem_1.AudioSystem.SetSwitch("char_p1orp3", i, t), AudioSystem_1.AudioSystem.SetRtpcValue("role_priority", o,
        {
            Actor: t
        }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[char_p1orp3] 实体声音模式设置P1/P3优先级和RTPC(role_priority)", ["char_p1orp3", i], ["RolePriority", a], ["actor";
t.GetName()])
    }
    static AddRolePrioritySummon(e, t, o)
    {
        GameAudioController.rQl.has(e) || GameAudioController.rQl.set(e, new Set), GameAudioController.rQl.get(e).has(t) || GameAudioController.rQl.get(e).add(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[char_p1orp3] 角色语音优先级记录召唤物", ["召唤师ID", e], ["召唤物ID", t], ["actor";
o.GetName()], ["update", GameAudioController.Kom.has(t)]), GameAudioController.Kom.set(t, o)
    }
    static RemoveRolePrioritySummon(e, t)
    {
        GameAudioController.rQl.has(e) && (GameAudioController.rQl.get(e).delete(t), GameAudioController.Kom.delete(t); 0 === GameAudioController.rQl.get(e).size && GameAudioController.rQl.delete(e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 43, "[char_p1orp3] 角色语音优先级移除记录的召唤物", ["召唤师ID", e], ["召唤物ID", t])
    }
    static RoleChangeController(e, t)
    {
        if (GameAudioController.rQl.has(e))
            for (const i of GameAudioController.rQl.get(e))
            {
                var o = GameAudioController.Kom.get(i);
                o?.IsValid() && GameAudioController.SetRolePriority(t ? 0 : 1, o)
            }
    }
    static AddPostAkEventHandle(e)
    {
        this.HUc.add(e)
    }
    static RemovePostAkEventHandle(e)
    {
        this.HUc.has(e) && this.HUc.delete(e)
    }
    static AddPostAkEventFadeOutTime(e, t, o)
    {
        this.qSp.set(e, [t, o])
    }
    static RemovePostAkEventFadeOutTime(e)
    {
        this.qSp.delete(e)
    }
    static xq1()
    {
        var e = RoleMorphAudioRulesAll_1.configRoleMorphAudioRulesAll.GetConfigList();
        if (e)
            for (const o of e)
            {
                var t = o.EnterMorphSwitch.split("\\");
                2 === t.length && (this.Dq1.set(o.MorphId,
                {
                    ExitEvent: o.ExitMorphEvent,
                    IgnoredType: o.IgnoredTypeList,
                    IgnoredEvent: o.IgnoredEventList,
                    SwitchName:
                    {
                        Key: t[0],
                        Value: t[1]
                    }
                }), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 43, "[MorphAudio] 初始化形态语音限制规则", ["ModelId", o.MorphId], ["ExitEvent", o.ExitMorphEvent], ["IgnoredType", o.IgnoredTypeList], ["IgnoredEvent", o.IgnoredEventList])
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 43, "[MorphAudio] RoleMorphAudioRules表格配置异常")
    }
    static HasMorphAudioConfig(e)
    {
        return this.Dq1.has(e)
    }
    static CheckMorphAudioPlay(e, t)
    {
        if (!this.Dq1.has(e)) return !0;
        let o = !1;
        return !(o = "string" == typeof t ? o || this.Dq1.get(e).IgnoredEvent.includes(t) : o || this.Dq1.get(e).IgnoredType.includes(t)) || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[MorphAudio] 形态语音受限制，跳过播放音频事件", ["ModelId", e], ["Event", t]), !1)
    }
    static PostEvent(e, t, o)
    {
        return this.bQc.PostEvent(e, t, o)
    }
    static RemoveEvent(e, t)
    {
        this.bQc.RemoveEvent(e, t)
    }
    static get k6l()
    {
        return this.kCd
    }
    static set k6l(e)
    {
        e !== this.kCd && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[BGM] 更新怪物BGM", ["Old";
this.k6l], ["New", e]); this.kCd = e)
    }
    static F21()
    {
        let e = "";
        var t = this.exl;
        o = this.k6l;
        this.exl = void 0;
        for (const a of this.oWe)
        {
            var i = EntitySystem_1.EntitySystem.Get(a)?.GetComponent(3);
            i?.Valid && (this.vWe(i), "" !== (i = this.N21(i))) && (e = i)
        }
        this.B6l = e;
        this.k6l = e;
        t === this.exl && o === this.k6l || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 43, "[BGM] 更新怪物最高等级", ["MonsterType";
this.exl]); this.CheckIgnoreByPlotKeep()) || this.uWe()
    }
    static vWe(e)
    {
        var t = e?.CreatureData;
        e && t?.GetLivingStatus() !== Protocol_1.Aki.Protocol.JEs.Proto_Dead && (void 0 === (t = t?.GetBaseInfo()?.Category.MonsterMatchType) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 43, "[BGM] 无效的怪物类型", ["怪物类型", t], ["实体ID", e.Entity.Id]) : (!this.exl || monsterMatchTypeLevel[t] > monsterMatchTypeLevel[this.exl]) && (this.exl = t, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 43, "[BGM.Debug] RefreshEnemyMaxLevel", ["MaxLevel", monsterMatchTypeLevel[t]], ["MonsterType";
this.exl], ["SourceEntity", e.Entity.Id], ["SourceEntityName", e?.Actor.GetName()]))
    }
    static N21(e)
    {
        var t;
        o = e.CreatureData.GetAttributeComponent();
        i = e.Entity.GetComponent(222);
        if (o.FightMusic) return this.B6l = o.FightMusic;
        this.k6l = o.FightMusic, o.FightMusic;
        let a = "";
        if (o.FightMusics && 0 < o.FightMusics.Element.length)
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[BGM.Debug] 新BGM配置", ["FightMusics", o.FightMusics.Element]);
            this.q6l ? (this.G6l(); this.q6l.length = 0) : this.q6l = [];
            for (const n of o.FightMusics.Element) n.ActivateTag ? (t = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagByName(n.ActivateTag)) && (this.q6l.push(
            {
                TagId: t.TagId,
                Music: n.FightMusic,
                TagComp: i
            }), i?.AddTagAddOrRemoveListener(t.TagId; this.O6l), i?.HasTag(t.TagId)) && (a = n.FightMusic, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 43, "[BGM.Debug] 满足播放条件的BGM", ["BGM", a]) : (a = n.FightMusic, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[BGM.Debug] 满足播放条件的BGM", ["BGM", a]))
        }
        return a
    }
    static F6l(e)
    {
        this.k6l !== e && (this.k6l = e; this.uWe())
    }
    static GetMonsterTypeState()
    {
        var e;
        return this.OCd && void 0 !== this.exl ? 0 < this.k6l.length ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 43, "[BGM] 使用怪物标签音乐", ["Tag";
this.k6l]); this.k6l) : (e = monsterMatchTypeState[this.exl], Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[BGM] 使用怪物通用音乐", ["Type", e]), e) : "none"
    }
    static G6l()
    {
        if (this.q6l)
            for (const e of this.q6l) e.TagComp && e.TagComp.RemoveTagAddOrRemoveListener(e.TagId; this.O6l)
    }
    static qCd()
    {
        this.exl = void 0;
        this.k6l = "";
        this.B6l = "";
        this.G6l();
        this.q6l = void 0
    }
    static get IsPlayingBattleMusic()
    {
        return this.OCd
    }
    static TrySetPlayerHurtEnemy()
    {
        this.Jje || (this.Jje = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 56, "[BGM] 触发:战斗中首次造成伤害"); this.CheckIgnoreByPlotKeep()) || this.SetPlayerWwiseState(!0, !0)
    }
    static SetPlayerWwiseState(e, t)
    {
        e ? t && "battle_strong" !== this.Zje ? (this.Zje = "battle_strong", AudioSystem_1.AudioSystem.SetState("battle_music_state", "battle_strong"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 43, "[BGM] 切换玩家战斗音乐状态: 进入战斗造成伤害")) : "battle_in" !== this.Zje && (this.Zje = "battle_in", AudioSystem_1.AudioSystem.SetState("battle_music_state", "battle_in"), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 43, "[BGM] 切换玩家战斗音乐状态: 进入战斗未造成伤害") : (this.Zje = "none", AudioSystem_1.AudioSystem.SetState("battle_music_state", "none"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 43, "[BGM] 切换玩家战斗音乐状态: 非战斗状态"))
    }
    static EWe(e)
    {
        e ? (AudioSystem_1.AudioSystem.SetState("music_group", "battle"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 43, "[BGM] 切换战斗音乐状态:战斗")) : (AudioSystem_1.AudioSystem.SetState("music_group", "field"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 43, "[BGM] 切换战斗音乐状态:非战斗"))
    }
    static uWe()
    {
        var e = this.GetMonsterTypeState();
        AudioSystem_1.AudioSystem.SetState("monster_type", e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 43, "[BGM] 切换怪物类型状态:", ["Group", "monster_type"], ["State", e])
    }
    static OnEnterBattleState()
    {
        this.OCd || (this.OCd = !0; this.SetPlayerWwiseState(!0); this.uWe(); this.EWe(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[AreaAudio] BGM切换至战斗状态"))
    }
    static OnExitBattleState()
    {
        this.OCd && (0 !== this.oWe.size ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 43, "[BGM] 脱战延迟时已有新仇恨，忽略脱战") : (this.GCd?.Valid() && (TimerSystem_1.TimerSystem.Remove(this.GCd); this.GCd = void 0); this.eHd() ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[AreaAudio] 没有仇恨对象，但处于无音区玩法，暂不退出战斗状态") : (this.OCd = !1; this.Jje = !1; this.EWe(!1); this.SetPlayerWwiseState(!1); this.uWe(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[AreaAudio] 离开战斗,BGM切换回常态"))))
    }
    static TryUpdateBattleState()
    {
        var e = 0 !== this.oWe.size;
        e && this.GCd?.Valid() && (TimerSystem_1.TimerSystem.Remove(this.GCd); this.GCd = void 0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 43, "[BGM] 离开战斗但脱战时间过短，已忽略本次脱战");
        this.OCd !== e && (e ? this.CheckIgnoreByPlotKeep() || this.OnEnterBattleState() : this.GCd?.Valid() || (this.GCd = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.GCd = void 0;
            0 === this.oWe.size && this.OnExitBattleState()
        }, LEAVE_BATTLE_DELAY_MS)))
    }
    static CheckIgnoreByPlotKeep()
    {
        return ModelManager_1.ModelManager.PlotModel.KeepBgAudio ? (this.zje = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 56, "[BGM] 提示: 剧情期间保持原背景音乐，跳过切换"), !0) : !!this.zje && (this.zje = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 56, "[BGM] 提示: 由于先前被剧情保持了场景音乐，准备更新所有音乐状态"); this.TryUpdateBattleState(), !0)
    }
    static eHd()
    {
        for (const e of this.FCd)
            if (e[1]) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[AreaAudio] 处于激活的无音区玩法中", ["玩法ID", e[0]]), !0;
        return !1
    }
    static dWl(e)
    {
        for (const t of this.FCd) t[1] !== e && (this.FCd.set(t[0], e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 43, "[AreaAudio] 无音区玩法状态改变", ["玩法ID", t[0]], ["state", e])
    }
}
exports.GameAudioController = GameAudioController, (_a = GameAudioController).HWe = void 0;
GameAudioController.Nme = void 0;
GameAudioController.e5f = 0;
GameAudioController.Ltl = void 0;
GameAudioController.YTn = new EnvironmentCache;
GameAudioController.VWe = new Map;
GameAudioController.bQc = new RoleAudioVolumeInfo_1.RoleAudioVolumeInfo;
GameAudioController.ZUn = new StateRef_1.StateRef("weather_type", "none");
GameAudioController.bPl = new StateRef_1.StateRef("country", "none");
GameAudioController.Xvl = new StateRef_1.StateRef("patch_jinxi_openbox_state", "none");
GameAudioController.mie = 0;
GameAudioController.k2a = () =>
{
    var e = UE.KuroAudioStatics.GetAudioEnvironmentSubsystem(Info_1.Info.World);
    e?.IsValid() ? e.EnvironmentUpdatedDelegate.Add(() =>
    {
        var e;
        _a.Nme && (e = _a.Nme.ToUeVector(), _a.xin(e), _a.$Tn(e), _a.kWe(e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 57, "[Game.Environment] EnvironmentUpdatedDelegate")
    }) : Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 57, "[Game.Controller] AudioEnvironmentSubsystem 无效")
};
GameAudioController.nye = () =>
{
    _a.zUn(), AudioSystem_1.AudioSystem.PostEvent("on_world_done")
};
GameAudioController.FWe = () =>
{
    var e = ModelManager_1.ModelManager.GameModeModel?.MapConfig.MapId;
    _a.HWe = e ? ConfigManager_1.ConfigManager.AudioConfig?.GetMapConfig(e) : void 0, _a.HWe?.EnterEvent && (AudioSystem_1.AudioSystem.PostEvent(_a.HWe.EnterEvent), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 57, "[Game.World] PostEvent", ["Event", _a.HWe.EnterEvent]), _a.HWe?.Event && (AudioSystem_1.AudioSystem.PostEvent(_a.HWe.Event), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 57, "[Game.World] PostEvent", ["Event", _a.HWe.Event])
};
GameAudioController.uMe = () =>
{
    _a.HWe?.Event && (AudioSystem_1.AudioSystem.ExecuteAction(_a.HWe.Event, 0), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 57, "[Game.World] StopEvent", ["Event", _a.HWe.Event]), _a.HWe?.ExitEvent && (AudioSystem_1.AudioSystem.PostEvent(_a.HWe.ExitEvent), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 57, "[Game.World] PostEvent", ["Event", _a.HWe.ExitEvent]);
    _a.HWe = void 0;
    _a.Nme = void 0, AudioSystem_1.AudioSystem.PostEvent("on_world_cleanup")
};
GameAudioController.Ilt = () =>
{
    _a.zUn()
};
GameAudioController.UUn = e =>
{
    _a.UpdateAudioState(e.wSs)
};
GameAudioController.LZe = e =>
{
    1 === e ? AudioSystem_1.AudioSystem.PostEvent("global_pause_game_pause") : 0 === e && AudioSystem_1.AudioSystem.PostEvent("global_pause_game_resume")
};
GameAudioController.dIe = () =>
{
    _a.zUn()
};
GameAudioController.Hje = () =>
{
    if (ModelManager_1.ModelManager.AreaModel?.AreaInfo && ConfigManager_1.ConfigManager.InfluenceConfig)
    {
        var t;
        o = ModelManager_1.ModelManager.AreaModel.AreaInfo;
        let e = "none";
        o.StateId && (t = ConfigManager_1.ConfigManager.InfluenceConfig.GetStateConfig(o.StateId); e = t?.WwiseStateName || e), "none" === e && (t = ConfigManager_1.ConfigManager.InfluenceConfig.GetCountryConfig(o.CountryId); e = t?.WwiseStateName || e);
        _a.bPl.State = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[Game.World] Change area, update country audio", ["WwiseStateName", e])
    }
    ModelManager_1.ModelManager.AreaModel?.AreaInfo && (_a.jBv() ? ("jinzhou" !== _a.Xvl.State && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[Game.World] 切换至今州地区"); _a.Xvl.State = "jinzhou") : ("none" !== _a.Xvl.State && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[Game.World] 切换至非今州地区"); _a.Xvl.State = "none"))
};
GameAudioController.OnTeleportStart = () =>
{
    _a.dWl(!1)
};
GameAudioController.rQl = new Map;
GameAudioController.Kom = new Map;
GameAudioController.HUc = new Set;
GameAudioController.qSp = new Map;
GameAudioController.hWe = e =>
{
    _a.CheckIgnoreByPlotKeep();
    for (const i of Array.from(_a.qSp.keys()))
    {
        var [t, o] = _a.qSp.get(i);
        t === e.FlowIncId && (_a.qSp.delete(i), AudioSystem_1.AudioSystem.ExecuteAction(i, 0,
        {
            TransitionDuration: o
        }), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 43, "[PostAkEventAudio] 剧情结束，移除FadeOutTime记录", ["Handle", i], ["FlowIncId", t], ["Time", o])
    }
};
GameAudioController.jUc = (e, t) =>
{
    if (e !== t || 0 !== _a.HUc.size)
    {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[PostAkEventAudio] 地图变更", ["Old", e], ["New", t]), ConfigManager_1.ConfigManager.WorldMapConfig.IsDungeonInWorld(t) && !ConfigManager_1.ConfigManager.WorldMapConfig.IsDungeonInWorld(e))
            for (const o of _a.HUc) AudioSystem_1.AudioSystem.ExecuteAction(o, 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[PostAkEventAudio] 全局音频事件Handle移除", ["Handle", o]);
        _a.HUc.clear()
    }
};
GameAudioController.Dq1 = new Map;
GameAudioController._7_ = (e, t, o) =>
{
    var i = e.GetComponent(318);
    a = e.EntityData?.GetActor();
    n = e.GetComponent(305)?.GetAkComponent();
    a && i && n ? (t = i.GetMorphData(t)?.ModelId, (i = i.GetMorphData(o)?.ModelId) && _a.Dq1.has(i) && (o = _a.Dq1.get(i), AudioSystem_1.AudioSystem.PostEvent(o.ExitEvent, n), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 43, "[MorphAudio] 发送旧状态的结束Event", ["EntityId", e.Id], ["OldModelId", i], ["ExitEvent", o.ExitEvent]), t && _a.Dq1.has(t) && (n = _a.Dq1.get(t), AudioSystem_1.AudioSystem.SetSwitch(n.SwitchName.Key, n.SwitchName.Value, a), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 43, "[MorphAudio] 切换新状态Switch", ["EntityId", e.Id], ["ModelId", t], ["Key", n.SwitchName.Key], ["Value", n.SwitchName.Value])) : Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 43, "[MorphAudio] Actor或MorphComp无效", ["EntityId", e.Id])
};
GameAudioController.oWe = new Set;
GameAudioController.zwa = e =>
{
    for (const t of e) _a.lWe(t)
};
GameAudioController.Jwa = e =>
{
    for (const t of e) _a.cWe(t)
};
GameAudioController.pr1 = e =>
{
    _a.oWe.has(e) && _a.cWe(e)
};
GameAudioController.lWe = e =>
{
    (EntitySystem_1.EntitySystem.Get(e)?.GetComponent(0)?.GetAttributeComponent())?.IgnoreFightMusic ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[BGM] 新增仇恨，配置忽略BGM，跳过", ["来源", e]) : (_a.oWe.add(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[BGM] 新增仇恨", ["来源", e]), _a.F21(), _a.TryUpdateBattleState(), _a.dWl(!0))
};
GameAudioController.cWe = e =>
{
    _a.oWe.has(e) && (_a.oWe.delete(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[BGM] 移除仇恨", ["来源", e]); 0 === _a.oWe.size) && (_a.qCd(), _a.TryUpdateBattleState())
};
GameAudioController.B6l = "";
GameAudioController.kCd = "";
GameAudioController.exl = void 0;
GameAudioController.q6l = void 0;
GameAudioController.O6l = (e, t) =>
{
    if (_a.q6l)
    {
        for (const o of _a.q6l)
            if (o.TagComp?.HasTag(o.TagId)) return void _a.F6l(o.Music)
    }
    else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 43, "[BGM] Tag变化更新怪物BGM,没有数据,设置默认BGM", ["tagId", e], ["exist", t]);
    _a.F6l(_a.B6l)
};
GameAudioController.OCd = !1;
GameAudioController.Jje = !1;
GameAudioController.Zje = "none";
GameAudioController.GCd = void 0;
GameAudioController.zje = !1;
GameAudioController.FCd = new Map;
GameAudioController.Fpi = (e, t) =>
{
    ModelManager_1.ModelManager.LevelPlayModel.GetProcessingLevelPlayInfo(e)?.LevelPlayTypeNumber !== LevelPlayDefine_1.levelPlayTypeToNumber.SilentArea || 2 === t || 1 === t || (_a.FCd.has(e) && _a.FCd.delete(e), _a.eHd()) || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[AreaAudio] 无音区玩法关闭/完成，尝试更新战斗音乐状态", ["id", e], ["state", t]), _a.TryUpdateBattleState())
};
GameAudioController.Hpi = e =>
{
    ModelManager_1.ModelManager.LevelPlayModel.GetProcessingLevelPlayInfo(e)?.LevelPlayTypeNumber !== LevelPlayDefine_1.levelPlayTypeToNumber.SilentArea || _a.FCd.has(e) || (_a.FCd.set(e, !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[AreaAudio] 进入无音区玩法范围，记录玩法ID", ["Id", e]))
};
GameAudioController.jpi = e =>
{
    _a.FCd.has(e) && (_a.FCd.delete(e), _a.eHd() || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[AreaAudio] 离开无音区玩法范围，尝试更新战斗音乐状态", ["Id", e]), _a.TryUpdateBattleState()))
};
//# sourceMappingURL=GameAudioController.js.map
