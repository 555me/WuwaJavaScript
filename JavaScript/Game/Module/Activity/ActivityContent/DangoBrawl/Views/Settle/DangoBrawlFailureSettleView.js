"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlFailureSettleView = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../../../../Ui/UiManager");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
DangoBrawlRetryCountItem_1 = require("../Common/DangoBrawlRetryCountItem");
DangoBrawlSettleButton_1 = require("./DangoBrawlSettleButton");
class DangoBrawlFailureSettleView extends UiViewBase_1.UiViewBase
{
    constructor(e)
    {
        super(e);
        this.lmM = void 0;
        this.jso = void 0;
        this.pgM = void 0;
        this.x9l = 0;
        this.ko_ = 0;
        this.T3v = !1;
        this.vgM = !1;
        this.rmM = () => new DangoBrawlRetryCountItem_1.DangoBrawlRetryCountItem;
        this._5e = () =>
        {
            var e = Object.assign(new DangoBrawlDefine_1.AfterLeaveInstanceDungeonOpenViewParam,
            {
                OpenViewName: DangoBrawlDefine_1.EDangoBrawlViewName.MainView
            });
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestLeaveInstanceDungeon(e)
        };
        this.ygM = () =>
        {
            var e;
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.TryLeaveIfActivityClosed() || (this.vgM ? (e = Object.assign(new DangoBrawlDefine_1.AfterLeaveInstanceDungeonOpenViewParam,
            {
                OpenViewName: DangoBrawlDefine_1.EDangoBrawlViewName.RoleSelectView,
                LevelId: this.x9l
            }), ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestLeaveInstanceDungeon(e)) : ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RestartInstanceDungeon())
        };
        this.SgM = e =>
        {
            this.vgM = 1 === e
        };
        this.MgM = e =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlSettleRoleBagDetailView");
            this.GetExtendToggle(7)?.SetToggleState(0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [3, UE.UIScrollViewWithScrollbarComponent], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIExtendToggle], [8, UE.UIExtendToggle], [9, UE.UIItem], [10, UE.UIText]];
        this.BtnBindInfo = [[7;
this.MgM], [8;
this.SgM]]
    }
    async OnBeforeStartAsync()
    {
        this.lmM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.rmM);
        this.jso = new DangoBrawlSettleButton_1.DangoBrawlFinalSettleButton;
        this.pgM = new DangoBrawlSettleButton_1.DangoBrawlFinalSettleButton;
        this.jso.OnClickCallBack = this._5e;
        this.pgM.OnClickCallBack = this.ygM, await Promise.all([this.jso.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
this.pgM.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())])
    }
    OnStart()
    {
        this.FFf();
        this.nOe()
    }
    OnAfterShow()
    {
        super.OnAfterShow();
        this.EgM()
    }
    EgM()
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager(!1)?.GetDangoId(!0) ?? 0;
        e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(e)?.AudioSettleDefeated;
        e && AudioSystem_1.AudioSystem.PostEvent(e)
    }
    OnBeforeDestroy()
    {
        ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager(!1)?.GetBattleFsm()?.ChangeState(DangoBrawlDefine_1.EDangoBrawlFsmState.GameExit), super.OnBeforeDestroy()
    }
    FFf()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData?.InstBase;
        this.x9l = e?.e8n ?? 0;
        this.ko_ = e?.Q6n ?? 0;
        e = (ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData?.GetOutGameData())?.GetLevelData(this.x9l);
        this.T3v = e?.IsNormalMode ?? !0
    }
    nOe()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData?.InstBase;
        t = e?.e8n ?? 0;
        i = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData?.GetOutGameData();
        r = i?.GetLevelData(t);
        o = e?.sz0 ?? 0;
        e = e?.nz0 ?? 0;
        a = r?.MaxRetryCount ?? 0;
        n = r?.WinCount ?? 0;
        r = r?.PassConditionDesc ?? "", [o, n] = (this.GetText(0)?.SetText(o + "/" + n), i?.GetLevelModeInfo(t) ?? ["", 0]);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), DangoBrawlDefine_1.EDangoBrawlTextKey.SettleTitle, o, n);
        this.lmM?.RefreshByData(DangoBrawlUtil_1.DangoBrawlUtil.BuildRetryHeartList(a, e)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), r)
    }
}
exports.DangoBrawlFailureSettleView = DangoBrawlFailureSettleView;
//# sourceMappingURL=DangoBrawlFailureSettleView.js.map
