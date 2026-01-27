"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityMotorLinkageSubView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../View/SubView/ActivitySubViewGeneralInfo"),
    MotorLinkageButtonItem_1 = require("./Component/MotorLinkageButtonItem"),
    roleAnimNameDefine = [
        ["RoleLDark", "RoleLBright"],
        ["RoleMDark", "RoleMBright"],
        ["RoleRDark", "RoleRBright"]
    ],
    fxDefineList = [6, 7, 5],
    buttonDefineList = [2, 3, 4],
    RESET_TIME_MS = 2e3;
class ActivityMotorLinkageSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.n2f = void 0, this.ActivityBaseData = void 0, this.Het = [], this.sNf = void 0, this.aNf = void 0, this.DIf = e => {
            e === this.ActivityBaseData?.Id && this.OnRefreshView()
        }, this.UOe = () => {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetActivityViewState, !1, 0), this.ActivityBaseData?.ReadSkipRedDot()
        }, this.Fr = e => {
            UiManager_1.UiManager.OpenView("MotoLinkageRewardView", e), this.ZNf(), this.ActivityBaseData?.SetCanSubViewPlayShowView(!0)
        }, this.CGf = e => {
            const r = this.o2f(e);
            this.sNf || (this.sNf = [], this.sNf.fill(!0, 0, roleAnimNameDefine.length)), this.hNf();
            let n = !0;
            for (const t of this.sNf)
                if (!t) {
                    n = !1;
                    break
                } roleAnimNameDefine.forEach((e, t) => {
                var i = r === t,
                    s = (i && (this.GetItem(fxDefineList[t])?.SetUIActive(!0), this.GetItem(fxDefineList[t])?.SetAlpha(1)), this.sNf[t]);
                s === i && !n || (this.sNf[t] = i, this.LevelSequencePlayer?.StopSequenceByKey(e[i ? 0 : 1]), this.LevelSequencePlayer?.PlaySequencePurely(e[i ? 1 : 0]))
            })
        }, this.lNf = () => {
            this.hNf(), this._Nf()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        e.push(this.tUm()), this.n2f = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this.n2f?.SetData(this.ActivityBaseData), this.n2f?.SetClickFunc(this.UOe), e.push(this.n2f.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.n2f?.SetBtnText("MotorLinkage_Go"), this.ActivityBaseData?.ReadRedDot()
    }
    OnRefreshView() {
        for (const e of this.Het) e.Refresh();
        this.Nqe(), this.BNe(), this.f4e()
    }
    OnBeforeDestroy() {
        this.hNf()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.DIf)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.DIf)
    }
    f4e() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshActivityTab, this.ActivityBaseData.Id)
    }
    PlaySubViewSequence(e, t) {
        let i = e;
        "ShowView" === e && (i = this.ActivityBaseData?.CanSubViewPlayShowView() ? "ShowView02" : "ShowView01"), super.PlaySubViewSequence(i, t)
    }
    Nqe() {
        var e = this.ActivityBaseData.GetAllIpCurrentProgress(),
            t = this.ActivityBaseData.GetAllIpTotalProgress();
        this.GetText(1)?.SetText(e + "/" + t)
    }
    BNe() {
        var e = this.ActivityBaseData.HasAnyRewardCanReceive(),
            t = this.ActivityBaseData.HasSkipRedDot();
        this.n2f?.SetFunctionRedDotVisible(t || e)
    }
    async tUm() {
        const s = this.ActivityBaseData.GetSortedIpList(),
            r = [];
        buttonDefineList.forEach((e, t) => {
            var i = new MotorLinkageButtonItem_1.MotorLinkageButton;
            this.Het.push(i), i.SetIpId(s[t]), i.SetClickCallback(this.Fr), i.SetEnterCallback(this.CGf), i.SetExitCallback(this.lNf), r.push(i.CreateThenShowByActorAsync(this.GetItem(e).GetOwner()))
        }), await Promise.all(r)
    }
    OnCommonViewStateChange(e) {
        this.LevelSequencePlayer?.StopPlayingSequence(), this.LevelSequencePlayer?.PlaySequencePurely(e ? "ShowView01" : "HideView01", !0), e && this.ZNf()
    }
    ZNf() {
        this.hNf(), this.Sbo()
    }
    Sbo() {
        this.sNf && roleAnimNameDefine.forEach((e, t) => {
            var i = fxDefineList[t],
                i = (this.GetItem(i)?.SetUIActive(!1), this.sNf[t]);
            i || (this.sNf[t] = !0, this.LevelSequencePlayer?.StopSequenceByKey(e[0]), this.LevelSequencePlayer?.PlaySequencePurely(e[1]))
        })
    }
    hNf() {
        this.aNf && (TimerSystem_1.GameplayTimerSystem.Remove(this.aNf), this.aNf = void 0)
    }
    _Nf() {
        this.aNf = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.Sbo(), this.aNf = void 0
        }, RESET_TIME_MS)
    }
    o2f(t) {
        return ActivityControllerHolder_1.ActivityControllerHolder.ActivityMotorLinkageController.ActivityData.GetSortedIpList().findIndex(e => e === t)
    }
}
exports.ActivityMotorLinkageSubView = ActivityMotorLinkageSubView;
//# sourceMappingURL=ActivityMotorLinkageSubView.js.map