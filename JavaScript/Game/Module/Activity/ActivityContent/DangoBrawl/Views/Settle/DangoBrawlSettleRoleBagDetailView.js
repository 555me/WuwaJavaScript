"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlSettleRoleBagDetailView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../../../../Ui/UiManager");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlItemTipsBase_1 = require("../ItemTips/DangoBrawlItemTipsBase");
DangoBrawlOutBackpackPanel_1 = require("../OutBackpack/DangoBrawlOutBackpackPanel");
class DangoBrawlSettleRoleBagDetailView extends UiViewBase_1.UiViewBase
{
    constructor(e)
    {
        super(e);
        this.BtM = .8;
        this.xtM = DangoBrawlDefine_1.DangoBrawlConst.GridSize * this.BtM;
        this.HXl = void 0;
        this.X8u = void 0;
        this.xJS = e =>
        {
            void 0 !== this.X8u && void 0 !== e.MyItemData && this.X8u.RefreshAndShow(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsData,
            {
                ItemId: e.MyItemData.MyConfigId,
                From: DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Fixed,
                GridItem: e.GetRootItem(),
                GridSize: this.xtM,
                ShowCombine: !0,
                OperationMode: DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Selected
            }))
        };
        this.rtM = () =>
        {
            this.X8u?.SetTipsVisible(!1)
        };
        this.iWS = e =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlCombineView", Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewOpenData,
            {
                FocusConfigId: e.ItemId,
                AllowCombine: !1,
                UseActData: !1,
                ShowIntoSelf: !0,
                ShowSelfIntoOther: !0
            }))
        };
        this.I5t = () =>
        {
            this.CloseMe()
        };
        this.ktM = () =>
        {
            this.X8u?.SetTipsVisible(!1);
            this.HXl?.ClearItemSelected()
        }
    }
    get Wim()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIText], [5, UE.UITexture], [6, UE.UIButtonComponent], [7, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.I5t], [1;
this.I5t], [6;
this.ktM]]
    }
    async OnBeforeStartAsync()
    {
        this.HXl = new DangoBrawlOutBackpackPanel_1.DangoBrawlOutBackpackPanel;
        this.HXl.SetEnableWeaponQualityFx(!0);
        this.X8u = new DangoBrawlItemTipsBase_1.DangoBrawlItemTipsBase;
        this.X8u.SetMaskAttach(this.GetButton(6));
        this.X8u.OnCombineInfoClick = this.iWS;
        this.GetButton(6)?.RootUIComp.SetUIActive(!1);
        this.HXl.OnItemClick = this.xJS;
        this.HXl.OnItemDeselect = this.rtM, await Promise.all([this.HXl.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.X8u.CreateThenShowByActorAsync(this.GetItem(7).GetOwner())]);
        this.X8u.SetTipsVisible(!1)
    }
    OnBeforeShow()
    {
        this.nOe()
    }
    async nOe()
    {
        var e;
        i = this.Wim;
        void 0 !== i && void 0 !== this.HXl && (e = i.FightersServerData.GetSelfFighter(); this.HXl.SetGridSize(DangoBrawlDefine_1.DangoBrawlConst.GridSize); this.HXl.SetIconScale(DangoBrawlDefine_1.EDangoBrawlOutIconScale.RoleDetail); this.HXl.SetMaxWeight(e?.Cost ?? 0), await this.HXl.RefreshByBagpackData(i.BagpackData); this.GetText(3)?.SetText(this.HXl.GetTotalPrice().toString()); this.GetText(4)?.SetText(this.HXl.GetTotalCost() + "/" + this.HXl.GetMaxWeight()); this.lyl(e?.RoleConfigId ?? 0))
    }
    lyl(e)
    {
        e <= 0 || void 0 !== (e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(e)) && this.SetTextureByPath(e.RoleBigIcon; this.GetTexture(5))
    }
}
exports.DangoBrawlSettleRoleBagDetailView = DangoBrawlSettleRoleBagDetailView;
//# sourceMappingURL=DangoBrawlSettleRoleBagDetailView.js.map
