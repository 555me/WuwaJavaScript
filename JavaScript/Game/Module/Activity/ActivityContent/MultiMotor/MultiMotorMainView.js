"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MultiMotorMainView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../Core/Common/Time"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    EditFormationDefine_1 = require("../../../EditFormation/EditFormationDefine"),
    LguiIntTween_1 = require("../../../Util/Lgui/LguiIntTween"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    MultiMotorDefine_1 = require("./MultiMotorDefine"),
    MultiMotorParkourMapItem_1 = require("./MultiMotorParkourMapItem"),
    TWEEN_DURATION = .3,
    ITEM_HEIGHT_INTERVAL = 20,
    BROADCAST_TIME = 5e3;
class MultiMotorMainView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.m_i = void 0, this.IT1 = new Map, this.qO0 = new Set, this.LerpCurve = void 0,
            this.DefaultOffsetY = 0, this.GridItemHeight = 0, this.Jjs = void 0, this.JTf = 0, this.r_0 =
            void 0, this.o_0 = void 0, this.si0 = () => {
                this.GetItem(9)
                    .SetUIActive(!0), this.GetItem(8)
                    .SetUIActive(!0), this.ShowBroadcast(1), this.JTf = TimeUtil_1.TimeUtil.GetServerTimeStamp()
            }, this.ai0 = e => {
                e = ModelManager_1.ModelManager.MultiMotorModel.GetLevelRankBattleMap()
                    ?.get(e) ?? 0;
                this.ShowBroadcast(MultiMotorDefine_1.multiMotorRankToBroadcastGroup[e] ?? 3)
            }, this.ci0 = (e, t) => {
                e === ModelManager_1.ModelManager.PlayerInfoModel.GetId() && (e = ConfigManager_1.ConfigManager
                    .MultiMotorConfig.GetMotorBuffById(t)) && e.BroadcastGroup && this.ShowBroadcast(e
                    .BroadcastGroup)
            }, this.hi0 = () => {
                this.li0()
            }, this.n_0 = () => {
                this.o_0 = void 0, this.r_0.PlayLevelSequenceByName("Close")
            }, this.s_0 = e => {
                "Close" === e && this.GetItem(5)
                    .SetUIActive(!1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIText],
            [9, UE.UIItem],
            [8, UE.UIItem]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MultiMotorRankInfoRefresh, this.hi0),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MultiMotorStart, this.si0), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.MultiMotorPassLine, this.ai0), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.MultiMotorBuffRefresh, this.ci0)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MultiMotorRankInfoRefresh, this.hi0),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MultiMotorStart, this.si0), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.MultiMotorPassLine, this.ai0), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.MultiMotorBuffRefresh, this.ci0)
    }
    async OnBeforeStartAsync() {
        this.m_i = this.OpenParam;
        var e = [];
        e.push(this.D4m()), e.push(this.dAn()), this.Jjs = new MultiMotorParkourMapItem_1
            .MultiMotorParkourMapItem(this.m_i), e.push(this.Jjs.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())), await Promise.all(e), this.r_0 = new LevelSequencePlayer_1.LevelSequencePlayer(
                this.GetItem(5)), this.r_0.BindSequenceCloseEvent(this.s_0), ModelManager_1.ModelManager
            .BattleUiModel.ChildViewData.SetChildrenVisible(18, [5, 4, 7, 3, 2, 11], !1)
    }
    OnBeforeDestroy() {
        this.a_0(), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(18, [5, 4, 7, 3,
            2, 11
        ], !0)
    }
    async D4m() {
        const t = new CustomPromise_1.CustomPromise;
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("RacingBetsRankChangeCurve");
        ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.CurveFloat, e => {
            this.LerpCurve = e, t.SetResult(void 0)
        }, 102, this.MemoryTag), await t.Promise
    }
    async dAn() {
        this.q4m();
        var t = [],
            i = (this.DefaultOffsetY = this.GetItem(4)
                .GetAnchorOffsetY(), ModelManager_1.ModelManager.MultiMotorModel.GetLevelRankBattleMap());
        if (i) {
            let e = 0;
            for (var [s] of i) t.push(this.Nn1(s, e++));
            await Promise.all(t)
        }
    }
    q4m() {
        this.GridItemHeight = this.GetItem(4)
            .Height
    }
    async Nn1(e, t) {
        var i = this.RT1()
            .GetOwner(),
            s = new MultiMotorRankItem,
            i = (await s.CreateThenShowByActorAsync(i), this.DefaultOffsetY - t * (this.GridItemHeight +
                ITEM_HEIGHT_INTERVAL));
        s.InitPlayerId(e, this.LerpCurve, i), s.RefreshRankNumber(0), this.IT1.set(e, s)
    }
    RT1() {
        var e = this.GetItem(4);
        return LguiUtil_1.LguiUtil.CopyItem(e, this.GetItem(3))
    }
    OnStart() {
        this.GetItem(5)
            .SetUIActive(!1), this.GetItem(4)
            .SetUIActive(!1), this._i0(), ActivityControllerHolder_1.ActivityControllerHolder
            .MultiMotorController?.OnMultiMotorMainViewOpened()
    }
    _i0() {
        this.GetItem(9)
            .SetUIActive(!1), this.GetItem(8)
            .SetUIActive(!1)
    }
    li0() {
        var e = ModelManager_1.ModelManager.MultiMotorModel.GetLevelRankBattleMap();
        if (e)
            for (const [s, r] of e) {
                var t, i = this.IT1.get(s);
                i || this.qO0.has(s) ? (i?.RefreshRankNumber(r), t = this.DefaultOffsetY - (r - 1) * (this
                    .GridItemHeight + ITEM_HEIGHT_INTERVAL), i?.RefreshOffsetY(t)) : (this.qO0.add(s), i =
                    this.IT1.size + this.qO0.size - 1, this.Nn1(s, i)
                    .then(() => {
                        this.qO0.delete(s);
                        var e, t = this.IT1.get(s);
                        t && (t.RefreshRankNumber(r), e = this.DefaultOffsetY - (r - 1) * (this
                            .GridItemHeight + ITEM_HEIGHT_INTERVAL), t.RefreshOffsetY(e))
                    }))
            }
    }
    OnTick(e) {
        this.Jjs.UpdatePlayerPosition(), this.sSt()
    }
    ShowBroadcast(e) {
        var e = ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorBroadcastByGroup(e);
        !e || e.length <= 0 || (e = e[Math.floor(MathUtils_1.MathUtils.GetRandomRange(0, e.length - 1))],
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e.Speaker), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(7), e.Content), this.GetItem(5)
            ?.SetUIActive(!0), this.r_0.PlayLevelSequenceByName("Start"), this.a_0(), this.o_0 =
            TimerSystem_1.TimerSystem.Delay(this.n_0, BROADCAST_TIME))
    }
    a_0() {
        this.o_0 && (TimerSystem_1.TimerSystem.Remove(this.o_0), this.o_0 = void 0)
    }
    sSt() {
        var e, t, i;
        0 !== this.JTf && (i = (TimeUtil_1.TimeUtil.GetServerTimeStamp() - this.JTf) * TimeUtil_1.TimeUtil
            .Millisecond, 0 !== Time_1.Time.FlowTimeDilation) && (e = ((e = Math.floor(i % TimeUtil_1
                .TimeUtil.Hour / TimeUtil_1.TimeUtil.Minute)) < 10 ? "0" : "") + e, t = ((t = Math.floor(i %
                TimeUtil_1.TimeUtil.Minute)) < 10 ? "0" : "") + t, i = ((i = Math.floor(100 * (i - Math
                .floor(i)))) < 10 ? "0" : "") + i, this.GetText(2)
            ?.SetText(e + `:${t}:` + i))
    }
}
exports.MultiMotorMainView = MultiMotorMainView;
class MultiMotorRankItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.PlayerId = 0, this.ui0 = 0, this.OffsetTween = void 0, this.LerpCurve =
            void 0, this.h_0 = void 0, this.l_0 = void 0, this.__0 = void 0, this.u_0 = void 0, this.c_0 =
            void 0, this.ci0 = (e, t) => {
                if (e === this.PlayerId) {
                    var i = ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorBuffById(t);
                    if (i) switch (i.EffectType) {
                        case 1:
                            this.ShowLeaderState(i.EffectTime);
                            break;
                        case 2:
                            this.ShowAccelerateState(i.EffectTime)
                    }
                }
            }, this.ai0 = e => {
                e === this.PlayerId && this.ShowFinishState()
            }, this.M4m = e => {
                this.GetOriginalItem()
                    .SetAnchorOffsetY(e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UISprite],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UINiagara]
        ]
    }
    OnStart() {
        this.OffsetTween = new LguiIntTween_1.LguiIntTween, this.OffsetTween.BindUpdateTween(this.M4m), this
            .h_0 = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(9)), this.l_0 =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(6)), this.__0 = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.GetItem(7)), this.GetItem(6)
            .SetUIActive(!1), this.GetItem(7)
            .SetUIActive(!1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MultiMotorBuffRefresh, this
                .ci0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MultiMotorPassLine, this.ai0),
            this.l_0.BindSequenceCloseEvent(e => {
                "LeadClose" === e && this.GetItem(6)
                    .SetUIActive(!1)
            }), this.__0.BindSequenceCloseEvent(e => {
                "GetClose" === e && this.GetItem(7)
                    .SetUIActive(!1)
            })
    }
    OnDestroy() {
        this.OffsetTween.Destroy(), this.u_0 && (TimerSystem_1.TimerSystem.Remove(this.u_0), this.u_0 = void 0),
            this.c_0 && (TimerSystem_1.TimerSystem.Remove(this.c_0), this.c_0 = void 0), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.MultiMotorBuffRefresh, this.ci0), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.MultiMotorPassLine, this.ai0)
    }
    RefreshRankNumber(e) {
        this.ui0 = e, this.ui0 ? this.li0() : this.GetSprite(3)
            .SetUIActive(!1)
    }
    InitPlayerId(e, t, i) {
        this.PlayerId = e, this.LerpCurve = t, this.GetOriginalItem()
            .SetAnchorOffsetY(i), this.di0()
    }
    ShowLeaderState(e) {
        this.u_0 && (TimerSystem_1.TimerSystem.Remove(this.u_0), this.u_0 = void 0), this.GetItem(6)
            ?.SetUIActive(!0), this.l_0.PlayLevelSequenceByName("Lead"), this.u_0 = TimerSystem_1.TimerSystem
            .Delay(() => {
                this.u_0 = void 0, this.l_0.PlayLevelSequenceByName("LeadClose")
            }, 1e3 * e)
    }
    ShowAccelerateState(e) {
        this.c_0 && (TimerSystem_1.TimerSystem.Remove(this.c_0), this.c_0 = void 0), this.GetItem(7)
            ?.SetUIActive(!0), this.__0.PlayLevelSequenceByName("Get"), this.c_0 = TimerSystem_1.TimerSystem
            .Delay(() => {
                this.c_0 = void 0, this.__0.PlayLevelSequenceByName("GetClose")
            }, 1e3 * e)
    }
    ShowFinishState() {
        this.GetItem(9)
            .SetUIActive(!0), this.GetItem(10)
            .SetUIActive(!0), this.GetItem(11)
            .SetUIActive(!0), this.GetItem(12)
            .SetUIActive(!0), this.GetItem(14)
            .SetUIActive(!1), this.h_0.PlayLevelSequenceByName("Up");
        var e = this.GetUiNiagara(15);
        e && this.ui0 && (e.ColorParameter.Get("Color")
            .Constant = new UE.LinearColor(UE.Color.FromHex(MultiMotorDefine_1.multiMotorFinishNiagaraColor[
                this.ui0])), e.ColorParameter.Get("Line_Color")
            .Constant = new UE.LinearColor(UE.Color.FromHex(MultiMotorDefine_1
                .multiMotorFinishNiagaraLineColor[this.ui0])))
    }
    get mi0() {
        return ModelManager_1.ModelManager.PlayerInfoModel.GetId() === this.PlayerId
    }
    di0() {
        var e = ModelManager_1.ModelManager.OnlineModel.GetCurrentTeamListById(this.PlayerId);
        if (e) {
            this.GetText(0)
                .SetText(e.Name);
            var i = ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(this.PlayerId)
                ?.GetGroup(1)
                ?.GetCurrentRole()
                ?.RoleId ?? ModelManager_1.ModelManager.OnlineModel.GetWorldTeamPlayerFightInfo(this.PlayerId)
                ?.CurRoleId ?? 0;
            let t = void 0;
            if (i) {
                let e = 0;
                e = this.mi0 ? ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinIdByRoleId(i) :
                    ModelManager_1.ModelManager.OnlineModel.GetWorldTeamPlayerFightInfo(this.PlayerId)
                    ?.GetRoleInfoByConfigId(i)
                    ?.RoleSkinId ?? 0, t = (t = e ? ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(
                            e)
                        ?.RoleHeadIconBig ?? void 0 : t) || (ConfigManager_1.ConfigManager.RoleConfig
                        .GetRoleConfig(i)
                        ?.RoleHeadIconBig ?? void 0)
            }
            t && this.SetTextureByPath(t, this.GetTexture(1)), this.gi0(e.PlayerNumber), this.fi0(), this.Ci0(e
                .PingState)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("MotorParkour", 5, "联机摩托跑酷，属性排行Item初始化失败", ["PlayerId",
            this.PlayerId
        ], ["RankNumber", this.ui0])
    }
    gi0(e) {
        let t = void 0;
        t = this.mi0 ? EditFormationDefine_1.SELF_ONLINE_INDEX : EditFormationDefine_1.OTHER_ONLINE_INDEX;
        e = StringUtils_1.StringUtils.Format(t, e.toString()), e = ConfigManager_1.ConfigManager
            .UiResourceConfig.GetResourcePath(e);
        this.SetSpriteByPath(e, this.GetSprite(2), !1)
    }
    fi0() {
        this.GetItem(13)
            .SetUIActive(this.mi0), this.GetItem(14)
            .SetUIActive(this.mi0)
    }
    Ci0(e) {
        let t = void 0;
        switch (e) {
            case Protocol_1.Aki.Protocol.r7s.Proto_UNKNOWN:
                t = "SP_SignalUnknown";
                break;
            case Protocol_1.Aki.Protocol.r7s.Proto_POOR:
                t = "SP_SignalPoor"
        }
        var i, e = this.GetSprite(4);
        t ? (i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t), this.SetSpriteByPath(i, e, !
            1), e.SetUIActive(!0)) : e.SetUIActive(!1)
    }
    li0() {
        this.pi0(), this.vi0()
    }
    pi0() {
        this.GetSprite(3)
            .SetUIActive(!0);
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(MultiMotorDefine_1
            .multiMotorBattleRankSprite[this.ui0]);
        this.SetSpriteByPath(e, this.GetSprite(3), !1)
    }
    vi0() {
        this.ui0 && (this.GetItem(10)
            .SetColor(UE.Color.FromHex(MultiMotorDefine_1.multiMotorFinishItem1RankColor[this.ui0])), this
            .GetItem(11)
            .SetColor(UE.Color.FromHex(MultiMotorDefine_1.multiMotorFinishItem2RankColor[this.ui0])), this
            .GetItem(12)
            .SetColor(UE.Color.FromHex(MultiMotorDefine_1.multiMotorFinishItem3RankColor[this.ui0])), this
            .mi0 ? this.GetText(0)
            .SetColor(UE.Color.FromHex(MultiMotorDefine_1.MULTIMOTOR_SELF_NAME_COLOR)) : this.GetText(0)
            .SetColor(UE.Color.FromHex(MultiMotorDefine_1.multiMotorNameRankColor[this.ui0])))
    }
    RefreshOffsetY(e) {
        var t = this.GetOriginalItem()
            .GetAnchorOffsetY();
        this.OffsetTween.PlayTween(t, e, TWEEN_DURATION)
    }
}
//# sourceMappingURL=MultiMotorMainView.js.map
