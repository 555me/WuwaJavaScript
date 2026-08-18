"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MultiMotorMainView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../Core/Common/Log");
Time_1 = require("../../../../../Core/Common/Time");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
EditFormationDefine_1 = require("../../../EditFormation/EditFormationDefine");
LguiIntTween_1 = require("../../../Util/Lgui/LguiIntTween");
LguiUtil_1 = require("../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
MultiMotorDefine_1 = require("./MultiMotorDefine");
MultiMotorParkourMapItem_1 = require("./MultiMotorParkourMapItem");
TWEEN_DURATION = .3;
ITEM_HEIGHT_INTERVAL = 20;
BROADCAST_TIME = 5e3;
class MultiMotorMainView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.m_i = void 0;
        this.IT1 = new Map;
        this.pO0 = new Set;
        this.LerpCurve = void 0;
        this.DefaultOffsetY = 0;
        this.GridItemHeight = 0;
        this.Jjs = void 0;
        this.JTf = 0;
        this.__0 = void 0;
        this.u_0 = void 0;
        this.ji0 = () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("MotorParkour", 5, "ShowAfterMatchStart", ["StartFlowTime", ModelManager_1.ModelManager.MultiMotorModel.StartFlowTime]);
            this.GetItem(9).SetUIActive(!0);
            this.GetItem(8).SetUIActive(!0);
            this.ShowBroadcast(1);
            this.JTf = ModelManager_1.ModelManager.MultiMotorModel.StartFlowTime
        };
        this.$i0 = t =>
        {
            t = ModelManager_1.ModelManager.MultiMotorModel.GetLevelRankBattleMap()?.get(t) ?? 0;
            this.ShowBroadcast(MultiMotorDefine_1.multiMotorRankToBroadcastGroup[t] ?? 3)
        };
        this.Yi0 = (t, i) =>
        {
            t === ModelManager_1.ModelManager.PlayerInfoModel.GetId() && (t = ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorBuffById(i)) && t.BroadcastGroup && this.ShowBroadcast(t.BroadcastGroup)
        };
        this.Wi0 = () =>
        {
            this.Ki0()
        };
        this.c_0 = () =>
        {
            this.u_0 = void 0;
            this.__0.PlayLevelSequenceByName("Close")
        };
        this.d_0 = t =>
        {
            "Close" === t && this.GetItem(5).SetUIActive(!1)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIText], [9, UE.UIItem], [8, UE.UIItem]]
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MultiMotorRankInfoRefresh; this.Wi0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MultiMotorStart; this.ji0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MultiMotorPassLine; this.$i0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MultiMotorBuffRefresh; this.Yi0)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MultiMotorRankInfoRefresh; this.Wi0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MultiMotorStart; this.ji0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MultiMotorPassLine; this.$i0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MultiMotorBuffRefresh; this.Yi0)
    }
    async OnBeforeStartAsync()
    {
        this.m_i = this.OpenParam;
        var t = [];
        t.push(this.D4m()), t.push(this.dAn());
        this.Jjs = new MultiMotorParkourMapItem_1.MultiMotorParkourMapItem(this.m_i), t.push(this.Jjs.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), await Promise.all(t);
        this.__0 = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(5));
        this.__0.BindSequenceCloseEvent(this.d_0), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(18, [5, 4, 7, 8, 3, 2, 11], !1)
    }
    OnBeforeDestroy()
    {
        this.m_0(), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(18, [5, 4, 7, 8, 3, 2, 11], !0)
    }
    async D4m()
    {
        const i = new CustomPromise_1.CustomPromise;
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("RacingBetsRankChangeCurve");
        ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.CurveFloat; t =>
        {
            this.LerpCurve = t;
            i.SetResult(void 0)
        }, 102; this.MemoryTag), await i.Promise
    }
    async dAn()
    {
        this.q4m();
        var i = [];
        e = (this.DefaultOffsetY = this.GetItem(4).GetAnchorOffsetY(), ModelManager_1.ModelManager.MultiMotorModel.GetLevelRankBattleMap());
        if (e)
        {
            let t = 0;
            for (var [s] of e) i.push(this.Nn1(s, t++));
            await Promise.all(i)
        }
    }
    q4m()
    {
        this.GridItemHeight = this.GetItem(4).Height
    }
    async Nn1(t, i)
    {
        var e = this.RT1().GetOwner();
        s = new MultiMotorRankItem;
        e = (await s.CreateThenShowByActorAsync(e); this.DefaultOffsetY - i * (this.GridItemHeight + ITEM_HEIGHT_INTERVAL));
        s.InitPlayerId(t; this.LerpCurve, e), s.RefreshRankNumber(0);
        this.IT1.set(t, s)
    }
    RT1()
    {
        var t = this.GetItem(4);
        return LguiUtil_1.LguiUtil.CopyItem(t; this.GetItem(3))
    }
    OnStart()
    {
        this.GetItem(5).SetUIActive(!1);
        this.GetItem(4).SetUIActive(!1);
        this.Qi0();
        ModelManager_1.ModelManager.MoonTogetherModel.IsInMoonTogether = !0
    }
    OnBeforeShow()
    {
        ActivityControllerHolder_1.ActivityControllerHolder.MultiMotorController?.OnMultiMotorMainViewOpened()
    }
    Qi0()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("MotorParkour", 5, "ShowBeforeMatchStart");
        this.GetItem(9).SetUIActive(!1);
        this.GetItem(8).SetUIActive(!1)
    }
    Ki0()
    {
        var t = ModelManager_1.ModelManager.MultiMotorModel.GetLevelRankBattleMap();
        if (t)
            for (const [s, h] of t)
            {
                var i;
                e = this.IT1.get(s);
                e || this.pO0.has(s) ? (e?.RefreshRankNumber(h); i = this.DefaultOffsetY - (h - 1) * (this.GridItemHeight + ITEM_HEIGHT_INTERVAL), e?.RefreshOffsetY(i)) : (this.pO0.add(s); e = this.IT1.size + this.pO0.size - 1; this.Nn1(s, e).then(() =>
                {
                    this.pO0.delete(s);
                    var t;
                    i = this.IT1.get(s);
                    i && (i.RefreshRankNumber(h); t = this.DefaultOffsetY - (h - 1) * (this.GridItemHeight + ITEM_HEIGHT_INTERVAL), i.RefreshOffsetY(t))
                }))
            }
    }
    OnTick(t)
    {
        this.Jjs.UpdatePlayerPosition();
        this.sSt();
        for (var [, i] of this.IT1) i.TickAccelerateCountdown(t)
    }
    ShowBroadcast(t)
    {
        var t = ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorBroadcastByGroup(t);
        !t || t.length <= 0 || (t = t[Math.floor(MathUtils_1.MathUtils.GetRandomRange(0, t.length - 1))], LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), t.Speaker), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), t.Content); this.GetItem(5)?.SetUIActive(!0); this.__0.PlayLevelSequenceByName("Start"); this.m_0(); this.u_0 = TimerSystem_1.TimerSystem.Delay(this.c_0, BROADCAST_TIME))
    }
    m_0()
    {
        this.u_0 && (TimerSystem_1.TimerSystem.Remove(this.u_0); this.u_0 = void 0)
    }
    sSt()
    {
        var t, i, e;
        0 !== this.JTf && (e = (TimeUtil_1.TimeUtil.GetServerTimeStamp() - this.JTf) * TimeUtil_1.TimeUtil.Millisecond, 0 !== Time_1.Time.FlowTimeDilation) && (t = ((t = Math.floor(e % TimeUtil_1.TimeUtil.Hour / TimeUtil_1.TimeUtil.Minute)) < 10 ? "0" : "") + t; i = ((i = Math.floor(e % TimeUtil_1.TimeUtil.Minute)) < 10 ? "0" : "") + i; e = ((e = Math.floor(100 * (e - Math.floor(e)))) < 10 ? "0" : "") + e; this.GetText(2)?.SetText(t + `:${i}:` + e))
    }
}
exports.MultiMotorMainView = MultiMotorMainView;
class MultiMotorRankItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.PlayerId = 0;
        this.Xi0 = 0;
        this.OffsetTween = void 0;
        this.LerpCurve = void 0;
        this.g_0 = void 0;
        this.f_0 = void 0;
        this.C_0 = void 0;
        this.p_0 = void 0;
        this.v_0 = void 0;
        this.Euv = 0;
        this.Iuv = 0;
        this.Tuv = 0;
        this.Ruv = 0;
        this.Yi0 = (t, i) =>
        {
            if (t === this.PlayerId)
            {
                var e = ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorBuffById(i);
                if (e) switch (e.EffectType)
                {
                    case 1:
                        this.ShowLeaderState(e.EffectTime);
                        break;
                    case 2:
                        this.ShowAccelerateState(e.EffectTime)
                }
            }
        };
        this.$i0 = t =>
        {
            t === this.PlayerId && this.ShowFinishState()
        };
        this.M4m = t =>
        {
            this.GetOriginalItem().SetAnchorOffsetY(t)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UITexture], [2, UE.UISprite], [3, UE.UISprite], [4, UE.UISprite], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UISprite], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UINiagara]]
    }
    OnStart()
    {
        this.OffsetTween = new LguiIntTween_1.LguiIntTween;
        this.OffsetTween.BindUpdateTween(this.M4m);
        var t = this.GetSprite(8);
        this.Euv = t.GetAnchorOffsetX();
        this.g_0 = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(9));
        this.f_0 = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(6));
        this.C_0 = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(7));
        this.GetItem(6).SetUIActive(!1);
        this.GetItem(7).SetUIActive(!1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MultiMotorBuffRefresh; this.Yi0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MultiMotorPassLine; this.$i0);
        this.f_0.BindSequenceCloseEvent(t =>
        {
            "LeadClose" === t && this.GetItem(6).SetUIActive(!1)
        });
        this.C_0.BindSequenceCloseEvent(t =>
        {
            "GetClose" === t && this.GetItem(7).SetUIActive(!1)
        })
    }
    OnDestroy()
    {
        this.OffsetTween.Destroy();
        this.p_0 && (TimerSystem_1.TimerSystem.Remove(this.p_0); this.p_0 = void 0);
        this.v_0 && (TimerSystem_1.TimerSystem.Remove(this.v_0); this.v_0 = void 0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MultiMotorBuffRefresh; this.Yi0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MultiMotorPassLine; this.$i0)
    }
    RefreshRankNumber(t)
    {
        this.Xi0 = t;
        this.Xi0 ? this.Ki0() : this.GetSprite(3).SetUIActive(!1)
    }
    InitPlayerId(t, i, e)
    {
        this.PlayerId = t;
        this.LerpCurve = i;
        this.GetOriginalItem().SetAnchorOffsetY(e);
        this.zi0()
    }
    ShowLeaderState(t)
    {
        this.p_0 && (TimerSystem_1.TimerSystem.Remove(this.p_0); this.p_0 = void 0);
        this.GetItem(6)?.SetUIActive(!0);
        this.f_0.PlayLevelSequenceByName("Lead");
        this.p_0 = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.p_0 = void 0;
            this.f_0.PlayLevelSequenceByName("LeadClose")
        }, 1e3 * t)
    }
    ShowAccelerateState(t)
    {
        this.v_0 && (TimerSystem_1.TimerSystem.Remove(this.v_0); this.v_0 = void 0);
        this.GetItem(7)?.SetUIActive(!0);
        this.C_0.PlayLevelSequenceByName("Get");
        var i = this.GetSprite(8);
        i.SetAnchorOffsetX(this.Euv);
        this.Iuv = this.Euv - i.Width;
        this.Tuv = 0;
        this.Ruv = 1e3 * t;
        this.v_0 = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.v_0 = void 0;
            this.C_0.PlayLevelSequenceByName("GetClose")
        }, 1e3 * t)
    }
    TickAccelerateCountdown(t)
    {
        this.Ruv <= 0 || (this.Tuv = Math.min(this.Tuv + t; this.Ruv); t = this.Tuv / this.Ruv; t = this.Euv + t * (this.Iuv - this.Euv); this.GetSprite(8)?.SetAnchorOffsetX(t); this.Tuv >= this.Ruv && (this.Ruv = 0))
    }
    ShowFinishState()
    {
        this.GetItem(9)?.SetUIActive(!0);
        this.GetItem(10)?.SetUIActive(!0);
        this.GetItem(11)?.SetUIActive(!0);
        this.GetItem(12)?.SetUIActive(!0);
        this.GetItem(14)?.SetUIActive(!1);
        this.g_0?.PlayLevelSequenceByName("Up");
        var t = this.GetUiNiagara(15);
        t && this.Xi0 && (t.ColorParameter.Get("Color").Constant = new UE.LinearColor(UE.Color.FromHex(MultiMotorDefine_1.multiMotorFinishNiagaraColor[this.Xi0])), t.ColorParameter.Get("Line_Color").Constant = new UE.LinearColor(UE.Color.FromHex(MultiMotorDefine_1.multiMotorFinishNiagaraLineColor[this.Xi0])));
        this.rr0()
    }
    get Ji0()
    {
        return ModelManager_1.ModelManager.PlayerInfoModel.GetId() === this.PlayerId
    }
    zi0()
    {
        var t = ModelManager_1.ModelManager.OnlineModel.GetCurrentTeamListById(this.PlayerId);
        if (t)
        {
            this.GetText(0).SetText(t.Name);
            var e = ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(this.PlayerId)?.GetGroup(1)?.GetCurrentRole()?.RoleId ?? ModelManager_1.ModelManager.OnlineModel.GetWorldTeamPlayerFightInfo(this.PlayerId)?.CurRoleId ?? 0;
            let i = void 0;
            if (e)
            {
                let t = 0;
                t = this.Ji0 ? ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinIdByRoleId(e) : ModelManager_1.ModelManager.OnlineModel.GetWorldTeamPlayerFightInfo(this.PlayerId)?.GetRoleInfoByConfigId(e)?.RoleSkinId ?? 0;
                i = (i = t ? ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(t)?.RoleHeadIconBig ?? void 0 : i) || (ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e)?.RoleHeadIconBig ?? void 0)
            }
            i && this.SetTextureByPath(i; this.GetTexture(1));
            this.Zi0(t.PlayerNumber);
            this.er0();
            this.tr0(t.PingState)
        }
        else Log_1.Log.CheckInfo() && Log_1.Log.Info("MotorParkour", 5, "联机摩托跑酷，属性排行Item初始化失败,有可能是玩家已退出玩法", ["PlayerId";
this.PlayerId], ["RankNumber";
this.Xi0]);
        this.hav()
    }
    hav()
    {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_RankRoleHeadEmpty");
        this.SetTextureByPath(t; this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "PrefabTextItem_2689870187_Text");
        this.GetSprite(2).SetUIActive(!1);
        this.GetItem(13).SetUIActive(!1);
        this.GetItem(14).SetUIActive(!1);
        this.GetSprite(4).SetUIActive(!1)
    }
    Zi0(t)
    {
        let i = void 0;
        i = this.Ji0 ? EditFormationDefine_1.SELF_ONLINE_INDEX : EditFormationDefine_1.OTHER_ONLINE_INDEX;
        t = StringUtils_1.StringUtils.Format(i, t.toString());
        t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t);
        this.SetSpriteByPath(t; this.GetSprite(2), !1)
    }
    er0()
    {
        var t = this.Ji0;
        this.GetItem(13).SetUIActive(t);
        this.GetItem(14).SetUIActive(t), t && this.GetText(0).SetColor(UE.Color.FromHex(MultiMotorDefine_1.MULTIMOTOR_SELF_NAME_COLOR))
    }
    tr0(t)
    {
        let i = void 0;
        switch (t)
        {
            case Protocol_1.Aki.Protocol.r7s.Proto_UNKNOWN:
                i = "SP_SignalUnknown";
                break;
            case Protocol_1.Aki.Protocol.r7s.Proto_POOR:
                i = "SP_SignalPoor"
        }
        var e;
        t = this.GetSprite(4);
        i ? (e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i); this.SetSpriteByPath(e, t, !1); t.SetUIActive(!0)) : t.SetUIActive(!1)
    }
    Ki0()
    {
        this.ir0()
    }
    ir0()
    {
        this.GetSprite(3).SetUIActive(!0);
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(MultiMotorDefine_1.multiMotorBattleRankSprite[this.Xi0]);
        this.SetSpriteByPath(t; this.GetSprite(3), !1)
    }
    rr0()
    {
        this.Xi0 && (this.GetItem(10)?.SetColor(UE.Color.FromHex(MultiMotorDefine_1.multiMotorFinishItem1RankColor[this.Xi0])); this.GetItem(11)?.SetColor(UE.Color.FromHex(MultiMotorDefine_1.multiMotorFinishItem2RankColor[this.Xi0])); this.GetItem(12)?.SetColor(UE.Color.FromHex(MultiMotorDefine_1.multiMotorFinishItem3RankColor[this.Xi0])); this.GetText(0)?.SetColor(UE.Color.FromHex(MultiMotorDefine_1.multiMotorNameRankColor[this.Xi0])))
    }
    RefreshOffsetY(t)
    {
        var i = this.GetOriginalItem().GetAnchorOffsetY();
        this.OffsetTween.PlayTween(i, t, TWEEN_DURATION)
    }
}
//# sourceMappingURL=MultiMotorMainView.js.map
