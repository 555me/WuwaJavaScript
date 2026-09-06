"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityMotorLinkageSubView = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
UiManager_1 = require("../../../../Ui/UiManager");
ActivityController_1 = require("../../ActivityController");
ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../View/SubView/ActivitySubViewGeneralInfo");
MotorLinkageButtonItem_1 = require("./Component/MotorLinkageButtonItem");
roleAnimNameDefine = [["RoleLDark", "RoleLBright"], ["RoleMDark", "RoleMBright"], ["RoleRDark", "RoleRBright"]];
fxDefineList = [6, 7, 5];
buttonDefineList = [2, 3, 4];
RESET_TIME_MS = 2e3;
class ActivityMotorLinkageSubView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.t4f = void 0;
        this.ActivityBaseData = void 0;
        this.Het = [];
        this.Q9f = void 0;
        this.K9f = void 0;
        this.ERf = e =>
        {
            e === this.ActivityBaseData?.Id && this.OnRefreshView()
        };
        this.UOe = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetActivityViewState, !1, 0);
                this.ActivityBaseData?.ReadSkipRedDot()
            })
        };
        this.Fr = e =>
        {
            UiManager_1.UiManager.OpenView("MotoLinkageRewardView", e);
            this.HHf();
            this.ActivityBaseData?.SetCanSubViewPlayShowView(!0)
        };
        this.D6f = e =>
        {
            const r = this.e4f(e);
            this.Q9f || (this.Q9f = []; this.Q9f.fill(!0, 0, roleAnimNameDefine.length));
            this.X9f();
            let n = !0;
            for (const t of this.Q9f)
                if (!t)
                {
                    n = !1;
                    break
                } roleAnimNameDefine.forEach((e, t) =>
            {
                var i = r === t;
                s = (i && (this.GetItem(fxDefineList[t])?.SetUIActive(!0); this.GetItem(fxDefineList[t])?.SetAlpha(1)); this.Q9f[t]);
                s === i && !n || (this.Q9f[t] = i; this.LevelSequencePlayer?.StopSequenceByKey(e[i ? 0 : 1]); this.LevelSequencePlayer?.PlaySequencePurely(e[i ? 1 : 0]))
            })
        };
        this.Y9f = () =>
        {
            this.X9f();
            this.z9f()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var e = [];
        e.push(this.CDm());
        this.t4f = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.t4f?.SetData(this.ActivityBaseData);
        this.t4f?.SetClickFunc(this.UOe), e.push(this.t4f.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), await Promise.all(e)
    }
    OnStart()
    {
        this.t4f?.SetBtnText("MotorLinkage_Go");
        this.ActivityBaseData?.ReadRedDot()
    }
    OnRefreshView()
    {
        for (const e of this.Het) e.Refresh();
        this.Nqe();
        this.BNe();
        this.f4e()
    }
    OnBeforeDestroy()
    {
        this.X9f()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.ERf)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.ERf)
    }
    f4e()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshActivityTab; this.ActivityBaseData.Id)
    }
    PlaySubViewSequence(e, t)
    {
        let i = e;
        "ShowView" === e && (i = this.ActivityBaseData?.CanSubViewPlayShowView() ? "ShowView02" : "ShowView01"), super.PlaySubViewSequence(i, t)
    }
    Nqe()
    {
        var e = this.ActivityBaseData.GetAllIpCurrentProgress();
        t = this.ActivityBaseData.GetAllIpTotalProgress();
        this.GetText(1)?.SetText(e + "/" + t)
    }
    BNe()
    {
        var e = this.ActivityBaseData.HasAnyRewardCanReceive();
        t = this.ActivityBaseData.HasSkipRedDot();
        this.t4f?.SetFunctionRedDotVisible(t || e)
    }
    async CDm()
    {
        const s = this.ActivityBaseData.GetSortedIpList();
        r = [];
        buttonDefineList.forEach((e, t) =>
        {
            var i = new MotorLinkageButtonItem_1.MotorLinkageButton;
            this.Het.push(i);
            i.SetIpId(s[t]);
            i.SetClickCallback(this.Fr);
            i.SetEnterCallback(this.D6f);
            i.SetExitCallback(this.Y9f), r.push(i.CreateThenShowByActorAsync(this.GetItem(e).GetOwner()))
        }), await Promise.all(r)
    }
    OnCommonViewStateChange(e)
    {
        this.LevelSequencePlayer?.StopPlayingSequence();
        this.LevelSequencePlayer?.PlaySequencePurely(e ? "ShowView01" : "HideView01", !0), e && this.HHf()
    }
    HHf()
    {
        this.X9f();
        this.Sbo()
    }
    Sbo()
    {
        this.Q9f && roleAnimNameDefine.forEach((e, t) =>
        {
            var i = fxDefineList[t];
            i = (this.GetItem(i)?.SetUIActive(!1); this.Q9f[t]);
            i || (this.Q9f[t] = !0; this.LevelSequencePlayer?.StopSequenceByKey(e[0]); this.LevelSequencePlayer?.PlaySequencePurely(e[1]))
        })
    }
    X9f()
    {
        this.K9f && (TimerSystem_1.GameplayTimerSystem.Remove(this.K9f); this.K9f = void 0)
    }
    z9f()
    {
        this.K9f = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.Sbo();
            this.K9f = void 0
        }, RESET_TIME_MS)
    }
    e4f(t)
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.ActivityMotorLinkageController.ActivityData.GetSortedIpList().findIndex(e => e === t)
    }
}
exports.ActivityMotorLinkageSubView = ActivityMotorLinkageSubView;
//# sourceMappingURL=ActivityMotorLinkageSubView.js.map
