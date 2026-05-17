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
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    EditFormationDefine_1 = require("../../../EditFormation/EditFormationDefine"),
    LguiIntTween_1 = require("../../../Util/Lgui/LguiIntTween"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    MultiMotorDefine_1 = require("./MultiMotorDefine"),
    MultiMotorParkourMapItem_1 = require("./MultiMotorParkourMapItem"),
    TWEEN_DURATION = .3,
    ITEM_HEIGHT_INTERVAL = 20;
class MultiMotorMainView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.m_i = void 0, this.IT1 = new Map, this.LerpCurve = void 0, this.DefaultOffsetY = 0, this.GridItemHeight = 0, this.Jjs = void 0, this.JTf = 0, this.Pjp = () => {
            this.GetItem(9).SetUIActive(!0), this.GetItem(8).SetUIActive(!0), this.ShowBroadcast(0), this.JTf = ModelManager_1.ModelManager.MultiMotorModel.StartFlowTime
        }, this.Ajp = () => {
            this.ShowBroadcast(2)
        }, this.Ujp = () => {
            this.Djp()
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
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MultiMotorRankInfoRefresh, this.Ujp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MultiMotorStart, this.Pjp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MultiMotorPassLine, this.Ajp)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MultiMotorRankInfoRefresh, this.Ujp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MultiMotorStart, this.Pjp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MultiMotorPassLine, this.Ajp)
    }
    async OnBeforeStartAsync() {
        this.m_i = this.OpenParam;
        var t = [];
        t.push(this.D4m()), t.push(this.dAn()), this.Jjs = new MultiMotorParkourMapItem_1.MultiMotorParkourMapItem(this.m_i), t.push(this.Jjs.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), await Promise.all(t), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(18, [5, 4, 7, 3, 2], !1)
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(18, [5, 4, 7, 3, 2], !0)
    }
    async D4m() {
        const e = new CustomPromise_1.CustomPromise;
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("RacingBetsRankChangeCurve");
        ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.CurveFloat, t => {
            this.LerpCurve = t, e.SetResult(void 0)
        }, 102, this.MemoryTag), await e.Promise
    }
    async dAn() {
        this.q4m();
        var e = [],
            i = (this.DefaultOffsetY = this.GetItem(4).GetAnchorOffsetY(), ModelManager_1.ModelManager.MultiMotorModel.GetLevelRankBattleMap());
        if (i) {
            let t = 0;
            for (var [s] of i) e.push(this.Nn1(s, t++));
            await Promise.all(e)
        }
    }
    q4m() {
        this.GridItemHeight = this.GetItem(4).Height
    }
    async Nn1(t, e) {
        var i = this.RT1().GetOwner(),
            s = new MultiMotorRankItem,
            i = (await s.CreateThenShowByActorAsync(i), this.DefaultOffsetY - e * (this.GridItemHeight + ITEM_HEIGHT_INTERVAL));
        s.InitPlayerId(t, this.LerpCurve, i), s.RefreshRankNumber(0), this.IT1.set(t, s)
    }
    RT1() {
        var t = this.GetItem(4);
        return LguiUtil_1.LguiUtil.CopyItem(t, this.GetItem(3))
    }
    OnStart() {
        this.GetItem(5).SetUIActive(!1), this.GetItem(4).SetUIActive(!1), this.xjp()
    }
    xjp() {
        this.GetItem(9).SetUIActive(!1), this.GetItem(8).SetUIActive(!1)
    }
    Djp() {
        var t = ModelManager_1.ModelManager.MultiMotorModel.GetLevelRankBattleMap();
        if (t)
            for (var [e, i] of t) {
                e = this.IT1.get(e), i = (e?.RefreshRankNumber(i), this.DefaultOffsetY - (i - 1) * (this.GridItemHeight + ITEM_HEIGHT_INTERVAL));
                e?.RefreshOffsetY(i)
            }
    }
    OnTick(t) {
        this.Jjs.UpdatePlayerPosition(), this.sSt()
    }
    ShowBroadcast(t) {
        var t = ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorBroadcastByGroup(t);
        !t || t.length <= 0 || (t = t[Math.floor(MathUtils_1.MathUtils.GetRandomRange(0, t.length - 1))], this.GetItem(5).SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), t.Speaker), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), t.Content))
    }
    sSt() {
        var t, e, i;
        0 !== this.JTf && (i = (TimeUtil_1.TimeUtil.GetServerTimeStamp() - this.JTf) * TimeUtil_1.TimeUtil.Millisecond, 0 !== Time_1.Time.FlowTimeDilation) && (t = ((t = Math.floor(i % TimeUtil_1.TimeUtil.Hour / TimeUtil_1.TimeUtil.Minute)) < 10 ? "0" : "") + t, e = ((e = Math.floor(i % TimeUtil_1.TimeUtil.Minute)) < 10 ? "0" : "") + e, i = ((i = Math.floor(100 * (i - Math.floor(i)))) < 10 ? "0" : "") + i, this.GetText(2)?.SetText(t + `:${e}:` + i))
    }
}
exports.MultiMotorMainView = MultiMotorMainView;
class MultiMotorRankItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.PlayerId = 0, this.Bjp = 0, this.OffsetTween = void 0, this.LerpCurve = void 0, this.kjp = (t, e) => {
            if (t === this.PlayerId) switch (e) {
                case 0:
                    this.ShowLeaderState();
                    break;
                case 1:
                    this.ShowAccelerateState()
            }
        }, this.Ajp = t => {
            t === this.PlayerId && this.ShowFinishState()
        }, this.M4m = t => {
            this.GetOriginalItem().SetAnchorOffsetY(t)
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
            [14, UE.UIItem]
        ]
    }
    OnStart() {
        this.OffsetTween = new LguiIntTween_1.LguiIntTween, this.OffsetTween.BindUpdateTween(this.M4m), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MultiMotorBuffRefresh, this.kjp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MultiMotorPassLine, this.Ajp)
    }
    OnDestroy() {
        this.OffsetTween.Destroy(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MultiMotorBuffRefresh, this.kjp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MultiMotorPassLine, this.Ajp)
    }
    RefreshRankNumber(t) {
        this.Bjp = t, this.Bjp ? this.Djp() : this.GetSprite(3).SetUIActive(!1)
    }
    InitPlayerId(t, e, i) {
        this.PlayerId = t, this.LerpCurve = e, this.GetOriginalItem().SetAnchorOffsetY(i), this.qjp()
    }
    ShowLeaderState() {}
    ShowAccelerateState() {}
    ShowFinishState() {
        this.GetItem(9).SetUIActive(!0), this.GetItem(10).SetUIActive(!0), this.GetItem(11).SetUIActive(!0), this.GetItem(12).SetUIActive(!0), this.GetItem(14).SetUIActive(!1)
    }
    get Gjp() {
        return ModelManager_1.ModelManager.PlayerInfoModel.GetId() === this.PlayerId
    }
    qjp() {
        var t = ModelManager_1.ModelManager.OnlineModel.GetCurrentTeamListById(this.PlayerId);
        t ? (this.GetText(0).SetText(t.Name), this.Ojp(t.PlayerNumber), this.Fjp(), this.Njp(t.PingState)) : Log_1.Log.CheckError() && Log_1.Log.Error("MotorParkour", 5, "联机摩托跑酷，属性排行Item初始化失败", ["PlayerId", this.PlayerId], ["RankNumber", this.Bjp])
    }
    Ojp(t) {
        let e = void 0;
        e = this.Gjp ? EditFormationDefine_1.SELF_ONLINE_INDEX : EditFormationDefine_1.OTHER_ONLINE_INDEX;
        t = StringUtils_1.StringUtils.Format(e, t.toString()), t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t);
        this.SetSpriteByPath(t, this.GetSprite(2), !1)
    }
    Fjp() {
        this.GetItem(13).SetUIActive(this.Gjp), this.GetItem(14).SetUIActive(this.Gjp)
    }
    Njp(t) {
        let e = void 0;
        switch (t) {
            case Protocol_1.Aki.Protocol.r7s.Proto_UNKNOWN:
                e = "SP_SignalUnknown";
                break;
            case Protocol_1.Aki.Protocol.r7s.Proto_POOR:
                e = "SP_SignalPoor"
        }
        var i, t = this.GetSprite(4);
        e ? (i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e), this.SetSpriteByPath(i, t, !1), t.SetUIActive(!0)) : t.SetUIActive(!1)
    }
    Djp() {
        this.Vjp(), this.Hjp()
    }
    Vjp() {
        this.GetSprite(3).SetUIActive(!0);
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(MultiMotorDefine_1.multiMotorBattleRankSprite[this.Bjp]);
        this.SetSpriteByPath(t, this.GetSprite(3), !1)
    }
    Hjp() {
        this.Bjp && (this.GetItem(10).SetColor(UE.Color.FromHex(MultiMotorDefine_1.multiMotorFinishItem1RankColor[this.Bjp])), this.GetItem(11).SetColor(UE.Color.FromHex(MultiMotorDefine_1.multiMotorFinishItem2RankColor[this.Bjp])), this.GetItem(12).SetColor(UE.Color.FromHex(MultiMotorDefine_1.multiMotorFinishItem3RankColor[this.Bjp])), this.Gjp ? this.GetText(0).SetColor(UE.Color.FromHex(MultiMotorDefine_1.MULTIMOTOR_SELF_NAME_COLOR)) : this.GetText(0).SetColor(UE.Color.FromHex(MultiMotorDefine_1.multiMotorNameRankColor[this.Bjp])))
    }
    RefreshOffsetY(t) {
        var e = this.GetOriginalItem().GetAnchorOffsetY();
        this.OffsetTween.PlayTween(e, t, TWEEN_DURATION)
    }
}
//# sourceMappingURL=MultiMotorMainView.js.map