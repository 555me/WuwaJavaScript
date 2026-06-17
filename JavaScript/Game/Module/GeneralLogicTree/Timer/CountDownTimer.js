"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CountDownTimer = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    GeneralLogicTreeDefine_1 = require("../Define/GeneralLogicTreeDefine"),
    GeneralLogicTreeController_1 = require("../GeneralLogicTreeController"),
    LogicTreeTimerBase_1 = require("./LogicTreeTimerBase"),
    GENERAL_TIP_ID = 19,
    ONE_HUNDRED = 100;
class CountDownTimer extends LogicTreeTimerBase_1.LogicTreeTimerBase {
    constructor(e, i, t, r, n, o) {
        super(e, t, !0, o), this.MYt = -0, this.GP_ = -0, this.EYt = -0, this.SYt = -0, this.yYt = !1, this
            .IYt = 0, this.I$t = 0, this.Jut = 0, this.wqa = void 0, this.bJd = !1, this.DYt = (e, i, t, r) => {
                if (e && e === this.TreeId && this.InnerTimerType === i) {
                    var n = 1e3 * r;
                    switch (t) {
                        case Protocol_1.Aki.Protocol.s3s.H3m:
                            this.MYt += n;
                            break;
                        case Protocol_1.Aki.Protocol.s3s.Proto_Sub:
                            this.MYt -= n;
                            break;
                        case Protocol_1.Aki.Protocol.s3s.Proto_Set:
                            this.MYt = TimeUtil_1.TimeUtil.GetServerTimeStamp() + n
                    }
                    this.LYt(this.GetRemainTime())
                }
            }, this.OnTick = e => {
                var i = TimeUtil_1.TimeUtil.GetServerStopTimeStamp(),
                    t = i - this.IYt,
                    i = (this.IYt = i, this.SYt += t, this.GetRemainTime());
                i < 0 ? this.TYt() : 2 !== this.I$t && this.LYt(i)
            }, this.Yhp = () => {
                var e = ModelManager_1.ModelManager.GeneralLogicTreeModel.CountDownTimerViewMap?.get(this.I$t);
                if (void 0 === e) this.Bqa();
                else if (e === this.Jut) this.LYt(this.GetRemainTime());
                else {
                    let e = ModelManager_1.ModelManager.GeneralLogicTreeModel.CountDownTimerFuncMap?.get(this
                        .I$t);
                    void 0 === e && (e = [], ModelManager_1.ModelManager.GeneralLogicTreeModel
                        .CountDownTimerFuncMap?.set(this.I$t, e)), e.push([this.Jut, this.Yhp])
                }
            }, this.GKa = () => {
                this.zhp()
            }, this.kKa = () => {
                this.Yhp()
            }, this.Jut = i, this.I$t = r, this.wqa = n, this.MYt = 0
    }
    Destroy() {
        this.EndShowTimer(), this.bJd = !1, super.Destroy()
    }
    OnAddEvents() {
        this.bJd || (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GeneralLogicTreeTimerInfoChanged,
            this.DYt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.FailRangeTimerStartShow,
            this.GKa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.FailRangeTimerEndShow,
            this.kKa), this.bJd = !0)
    }
    OnRemoveEvents() {
        this.bJd && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GeneralLogicTreeTimerInfoChanged,
            this.DYt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .FailRangeTimerStartShow, this.GKa), EventSystem_1.EventSystem.Remove(EventDefine_1
            .EEventName.FailRangeTimerEndShow, this.kKa), this.bJd = !1)
    }
    TYt() {
        this.yYt || (this.yYt = !0, this.EndShowTimer(), GeneralLogicTreeController_1.GeneralLogicTreeController
            .RequestTimerEnd(this.TreeId, this.TimerType))
    }
    StartShowTimer(e, i) {
        e && (this.MYt = e, this.GP_ = i, this.EYt = TimeUtil_1.TimeUtil.GetServerStopTimeStamp(), this.SYt = 0,
            this.IYt = this.EYt, ModelManager_1.ModelManager.GeneralLogicTreeModel.SetTimerUiOwnerId(this
                .TreeId), 2 !== this.I$t && this.Yhp(), this.OnAddEvents())
    }
    EndShowTimer() {
        this.OnRemoveEvents(), this.zhp()
    }
    zhp() {
        var e = ModelManager_1.ModelManager.GeneralLogicTreeModel.CountDownTimerViewMap?.get(this.I$t);
        if (void 0 !== e)
            if (e === this.Jut) this.LYt(0);
            else {
                var i = ModelManager_1.ModelManager.GeneralLogicTreeModel.CountDownTimerFuncMap?.get(this.I$t);
                if (void 0 !== i && 0 !== i.length) {
                    for (const t of i)
                        if (t[0] === this.Jut) {
                            i.splice(i.indexOf(t), 1);
                            break
                        } 0 === i.length && ModelManager_1.ModelManager.GeneralLogicTreeModel
                        .CountDownTimerFuncMap?.delete(this.I$t)
                }
            }
    }
    Jhp() {
        ModelManager_1.ModelManager.GeneralLogicTreeModel.CountDownTimerViewMap?.delete(this.I$t);
        var e, i = ModelManager_1.ModelManager.GeneralLogicTreeModel.CountDownTimerFuncMap?.get(this.I$t);
        void 0 !== i && 0 !== i.length && ((e = i.pop()) && e[1](), 0 === i.length) && ModelManager_1
            .ModelManager.GeneralLogicTreeModel.CountDownTimerFuncMap?.delete(this.I$t)
    }
    Bqa() {
        var e = this.GetRemainTime();
        if (e <= 0) Log_1.Log.CheckInfo() && Log_1.Log.Info("GamePlayTimer", 18, "倒计时剩余时间不足", ["开始时间", this
            .EYt], ["结束时间", this.MYt], ["treeIncId", this.TreeId]);
        else switch (Log_1.Log.CheckInfo() && Log_1.Log.Info("GamePlayTimer", 18, "倒计时开始", ["开始时间", this.EYt], [
                "结束时间", this.MYt
            ], ["treeIncId", this.TreeId]), ModelManager_1.ModelManager.GeneralLogicTreeModel
            .CountDownTimerViewMap?.set(this.I$t, this.Jut), this.I$t) {
            case 0:
                this.bqa(e);
                break;
            case 1:
                this.qqa(e);
                break;
            case 3:
                this.Zk_(e);
                break;
            case 4:
                this.HWc(e);
                break;
            case 5:
                this.lgf(e);
                break;
            case 6:
                this.EYp(e)
        }
    }
    bqa(e) {
        var i = ConfigManager_1.ConfigManager.GenericPromptConfig.GetPromptInfo(GENERAL_TIP_ID),
            t = [],
            r = Math.floor(e % TimeUtil_1.TimeUtil.Hour / TimeUtil_1.TimeUtil.Minute),
            n = Math.floor(e % TimeUtil_1.TimeUtil.Minute),
            o = Math.floor((e - Math.floor(e)) * ONE_HUNDRED),
            r = (t.push((r < 10 ? "0" : "") + r), t.push((n < 10 ? "0" : "") + n), t.push((o < 10 ? "0" : "") +
                o), UiManager_1.UiManager.GetViewByName("CountDownFloatTips"));
        r && !ModelManager_1.ModelManager.GeneralLogicTreeModel.CountDownViewClosing || ControllerHolder_1
            .ControllerHolder.GenericPromptController.ShowPromptByItsType(i.TypeId, void 0, void 0, void 0, t,
                GENERAL_TIP_ID), this.LYt(e)
    }
    qqa(e) {
        var i;
        UiManager_1.UiManager.GetViewByName("CountDownChallenge") && !ModelManager_1.ModelManager
            .GeneralLogicTreeModel.CountDownViewClosing || (i = new GeneralLogicTreeDefine_1
                .ChallengeCountDownViewParams(this.MYt, this.wqa), UiManager_1.UiManager.OpenView(
                    "CountDownChallenge", i)), this.LYt(e)
    }
    Zk_(e) {
        UiManager_1.UiManager.GetViewByName("ShipTowerCountDownView") && !ModelManager_1.ModelManager
            .GeneralLogicTreeModel.CountDownViewClosing || UiManager_1.UiManager.OpenView(
                "ShipTowerCountDownView", {
                    EndTime: this.MYt
                }), this.LYt(e)
    }
    HWc(e) {
        var i;
        UiManager_1.UiManager.GetViewByName("GreatSwordCountDownView") && !ModelManager_1.ModelManager
            .GeneralLogicTreeModel.CountDownViewClosing || (i = new GeneralLogicTreeDefine_1
                .ChallengeCountDownViewParams(this.MYt, this.wqa), UiManager_1.UiManager.OpenView(
                    "GreatSwordCountDownView", i)), this.LYt(e)
    }
    lgf(e) {
        UiManager_1.UiManager.GetViewByName("MotorcycleCountDownView") && !ModelManager_1.ModelManager
            .GeneralLogicTreeModel.CountDownViewClosing || UiManager_1.UiManager.OpenView(
                "MotorcycleCountDownView"), this.LYt(e)
    }
    EYp(e) {
        var i;
        UiManager_1.UiManager.GetViewByName("CyberpunkCountDownView") && !ModelManager_1.ModelManager
            .GeneralLogicTreeModel.CountDownViewClosing || (i = {
                Title: this.wqa
            }, UiManager_1.UiManager.OpenView("CyberpunkCountDownView", i)), this.LYt(e)
    }
    GetRemainTime() {
        var e = (this.MYt - (this.EYt + this.SYt)) / 1e3,
            i = 0 !== this.GP_ ? (this.MYt - this.GP_) / 1e3 : -1;
        return Math.max(e, 0, i)
    }
    LYt(i) {
        if (ModelManager_1.ModelManager.GeneralLogicTreeModel.IsTimerUiOwner(this.TreeId)) {
            let e = "CountDownFloatTips";
            switch (this.I$t) {
                case 0:
                    e = "CountDownFloatTips";
                    break;
                case 1:
                    e = "CountDownChallenge";
                    break;
                case 3:
                    e = "ShipTowerCountDownView";
                    break;
                case 4:
                    e = "GreatSwordCountDownView";
                    break;
                case 5:
                    e = "MotorcycleCountDownView";
                    break;
                case 6:
                    e = "CyberpunkCountDownView"
            }
            var t = UiManager_1.UiManager.GetViewByName(e);
            t ? i ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGamePlayCdChanged, i, this.MYt) :
                void 0 !== t.ClosePromise ? this.Jhp() : (ModelManager_1.ModelManager.GeneralLogicTreeModel
                    .CountDownViewClosing = !0, UiManager_1.UiManager.CloseView(e, e => {
                        e && (ModelManager_1.ModelManager.GeneralLogicTreeModel.CountDownViewClosing = !1,
                            this.Jhp())
                    })) : this.Jhp()
        }
    }
}
exports.CountDownTimer = CountDownTimer;
//# sourceMappingURL=CountDownTimer.js.map
