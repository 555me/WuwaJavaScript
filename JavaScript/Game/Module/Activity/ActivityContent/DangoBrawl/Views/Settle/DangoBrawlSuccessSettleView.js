"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlSuccessSettleView = exports.EDangoBrawlSuccessSettleBtnMode = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../../../../Ui/UiManager");
CommonItemSmallItemGrid_1 = require("../../../../../Common/ItemGrid/CommonItemSmallItemGrid");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
DangoBrawlRetryCountItem_1 = require("../Common/DangoBrawlRetryCountItem");
DangoBrawlSettleButton_1 = require("./DangoBrawlSettleButton");
var EDangoBrawlSuccessSettleBtnMode;
! function (e)
{
    e[e.Normal = 0] = "Normal";
    e[e.NormalLastLevel = 1] = "NormalLastLevel";
    e[e.AdventureLastLevel = 2] = "AdventureLastLevel"
}(EDangoBrawlSuccessSettleBtnMode = exports.EDangoBrawlSuccessSettleBtnMode || (exports.EDangoBrawlSuccessSettleBtnMode = {}));
class DangoBrawlSuccessSettleView extends UiViewBase_1.UiViewBase
{
    constructor(e)
    {
        super(e);
        this.seM = void 0;
        this.bOe = void 0;
        this.jso = void 0;
        this.kWt = void 0;
        this.avt = [];
        this.GtM = !1;
        this.OtM = void 0;
        this.x9l = 0;
        this.w$p = 0;
        this.qtM = new Map([[0, DangoBrawlDefine_1.EDangoBrawlTextKey.SettleBack], [1, DangoBrawlDefine_1.EDangoBrawlTextKey.SettleNextLevel], [2, DangoBrawlDefine_1.EDangoBrawlTextKey.SettleGoAdventure]]);
        this.eeM = () => new DangoBrawlRetryCountItem_1.DangoBrawlRetryCountItem;
        this.rOe = () =>
        {
            var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return e.ShowReceivedCallBack = this.nmp, e
        };
        this.nmp = e => this.GtM;
        this._5e = () =>
        {
            var e = (this.oQv?.GetLevelData(this.x9l))?.IsNormalMode ?? !0;
            e = Object.assign(new DangoBrawlDefine_1.AfterLeaveInstanceDungeonOpenViewParam,
            {
                OpenViewName: DangoBrawlDefine_1.EDangoBrawlViewName.LevelView,
                LevelId: this.x9l,
                IsNormalMode: e
            });
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestLeaveInstanceDungeon(e)
        };
        this.QOe = () =>
        {
            var e;
            this.w$p <= 0 || (e = Object.assign(new DangoBrawlDefine_1.AfterLeaveInstanceDungeonOpenViewParam,
            {
                OpenViewName: DangoBrawlDefine_1.EDangoBrawlViewName.RoleSelectView,
                LevelId: this.w$p
            }), ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestLeaveInstanceDungeon(e))
        };
        this.vtM = e =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlSettleRoleBagDetailView");
            this.GetExtendToggle(8)?.SetToggleState(0)
        }
    }
    get Wim()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData
    }
    get oQv()
    {
        return this.Wim?.GetOutGameData()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [3, UE.UIScrollViewWithScrollbarComponent], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIExtendToggle], [9, UE.UIItem], [10, UE.UIText]];
        this.BtnBindInfo = [[8;
this.vtM]]
    }
    async OnBeforeStartAsync()
    {
        this.seM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.eeM);
        this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3); this.rOe);
        this.jso = new DangoBrawlSettleButton_1.DangoBrawlFinalSettleButton;
        this.kWt = new DangoBrawlSettleButton_1.DangoBrawlFinalSettleButton;
        this.jso.OnClickCallBack = this._5e;
        this.kWt.OnClickCallBack = this.QOe, await Promise.all([this.jso.CreateThenShowByActorAsync(this.GetItem(6).GetOwner());
this.kWt.CreateThenShowByActorAsync(this.GetItem(7).GetOwner())])
    }
    OnStart()
    {
        this.FFf();
        this.FtM();
        this.nOe()
    }
    OnBeforeDestroy()
    {
        ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager(!1)?.GetBattleFsm()?.ChangeState(DangoBrawlDefine_1.EDangoBrawlFsmState.GameExit), super.OnBeforeDestroy()
    }
    FtM()
    {
        this.avt.splice(0);
        this.GtM = !1;
        var e;
        t = this.Wim?.GetSettleRewardedItems();
        if (void 0 !== t)
            if (0 === t.size) this.GtM = !0, 0 < (e = this.oQv?.GetLevelData(this.x9l)?.FirstClearDropId ?? 0) && this.avt.push(...ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e));
            else
            {
                var i = this.oQv?.GetLevelData(this.x9l)?.UnlockRoleIdList ?? [];
                for (const s of t) i.includes(s[0]) || this.avt.push([
                {
                    ItemId: s[0],
                    IncId: 0
                }, s[1]])
            }
    }
    FFf()
    {
        const t = (this.Wim?.InstBase)?.e8n ?? 0;
        var e;
        i = (this.oQv?.GetLevelData(t))?.IsNormalMode ?? !0;
        this.x9l = t, i ? void 0 !== (i = 0 <= (e = (i = this.oQv?.GetLevelDataList(!0) ?? []).findIndex(e => e.Id === t)) && e < i.length - 1 ? i[e + 1] : void 0) ? (this.OtM = EDangoBrawlSuccessSettleBtnMode.Normal; this.w$p = i.Id) : (this.OtM = EDangoBrawlSuccessSettleBtnMode.NormalLastLevel; e = this.oQv?.GetLevelDataList(!1) ?? []; this.w$p = 0 < e.length ? e[0].Id : 0) : void 0 !== (i = 0 <= (e = (i = this.oQv?.GetLevelDataList(!1) ?? []).findIndex(e => e.Id === t)) && e < i.length - 1 ? i[e + 1] : void 0) ? (this.OtM = EDangoBrawlSuccessSettleBtnMode.Normal; this.w$p = i.Id) : (this.OtM = EDangoBrawlSuccessSettleBtnMode.AdventureLastLevel; this.w$p = 0)
    }
    nOe()
    {
        var e = this.Wim?.InstBase;
        t = e?.e8n ?? 0;
        i = this.oQv?.GetLevelData(t);
        s = e?.sz0 ?? 0;
        e = e?.nz0 ?? 0;
        r = i?.MaxRetryCount ?? 0;
        a = i?.WinCount ?? 0;
        i = i?.AdditionRound ?? 0;
        a = a + (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1)?.HasEnteredAdditionRound ?? !1 ? i : 0), [i, s] = (this.GetText(0)?.SetText(s + "/" + a); this.oQv?.GetLevelModeInfo(t) ?? ["", 0]);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), DangoBrawlDefine_1.EDangoBrawlTextKey.SettleTitle, i, s);
        this.seM?.RefreshByData(DangoBrawlUtil_1.DangoBrawlUtil.BuildRetryHeartList(r, e));
        this.NtM();
        this.VtM(this.avt)
    }
    NtM()
    {
        var e = 0 < this.w$p && !this.oQv?.GetLevelData(this.w$p)?.IsPassed;
        switch (this.OtM)
        {
            case EDangoBrawlSuccessSettleBtnMode.Normal:
                this.kWt?.SetUiActive(!0);
                this.kWt?.SetConfirmText(this.qtM.get(1) ?? "");
                this.GetItem(5)?.SetUIActive(e);
                break;
            case EDangoBrawlSuccessSettleBtnMode.NormalLastLevel:
                this.kWt?.SetUiActive(!0);
                this.kWt?.SetConfirmText(this.qtM.get(2) ?? "");
                this.GetItem(5)?.SetUIActive(e);
                break;
            case EDangoBrawlSuccessSettleBtnMode.AdventureLastLevel:
                this.kWt?.SetUiActive(!1);
                this.GetItem(5)?.SetUIActive(!1)
        }
        this.jso?.SetUiActive(!0);
        this.jso?.SetConfirmText(this.qtM.get(0) ?? "")
    }
    VtM(e)
    {
        this.bOe?.RefreshByData(e)
    }
}
exports.DangoBrawlSuccessSettleView = DangoBrawlSuccessSettleView;
//# sourceMappingURL=DangoBrawlSuccessSettleView.js.map
