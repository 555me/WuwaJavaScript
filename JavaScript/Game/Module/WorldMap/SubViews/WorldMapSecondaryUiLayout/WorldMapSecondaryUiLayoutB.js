"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WorldMapSecondaryUiLayoutB = void 0;
const ButtonItem_1 = require("../../../Common/Button/ButtonItem");
WorldMapSecondaryUi_1 = require("../../ViewComponent/WorldMapSecondaryUi");
WorldMapDefine_1 = require("../../WorldMapDefine");
MapTipsActivateTipPanel_1 = require("../Common/MapTipsActivateTipPanel");
WorldMapSecondaryUiAutoPilotContext_1 = require("./WorldMapSecondaryUiAutoPilotContext");
WorldMapSecondaryUiContext_1 = require("./WorldMapSecondaryUiContext");
class WorldMapSecondaryUiLayoutB extends WorldMapSecondaryUi_1.WorldMapSecondaryUi
{

    constructor()
    {

        super(...arguments);
        this.LeftConfirmBtn = void 0;
        this.RightConfirmBtn = void 0;
        this.MiddleCenterBtn = void 0;
        this.LayoutContext = void 0;
        this.AutoPilotContext = void 0;
        this.MapTipsActivateTipPanel = void 0;
        this.OnLeftConfirmBtnClick = () =>
        {};
        this.OnRightConfirmBtnClick = () =>
        {};
        this.OnMiddleCenterBtnClick = () =>
        {};
        this.OnDelBtnClick = () =>
        {};
        this.PKt = t =>
        {

            this.OnRefreshPanel(t)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = WorldMapDefine_1.secondaryUiPanelComponentsRegisterInfoB;
        this.BtnBindInfo = [[10;
this.OnDelBtnClick]]
    }
    async OnBeforeStartAsync()
    {

        await super.OnBeforeStartAsync();
        this.GLf();
        this.MapTipsActivateTipPanel = new MapTipsActivateTipPanel_1.MapTipsActivateTipPanel;
        this._Gf();
        var t = [];
        t.push(this.uGf(this.LayoutContext)), t.push(this.MapTipsActivateTipPanel.CreateByActorAsync(this.GetItem(13).GetOwner())), await Promise.all(t)
    }
    GLf()
    {

        this.LeftConfirmBtn = new ButtonItem_1.ButtonItem(this.GetItem(7));
        this.LeftConfirmBtn.SetFunction(this.OnLeftConfirmBtnClick);
        this.RightConfirmBtn = new ButtonItem_1.ButtonItem(this.GetItem(8));
        this.RightConfirmBtn.SetFunction(this.OnRightConfirmBtnClick);
        this.MiddleCenterBtn = new ButtonItem_1.ButtonItem(this.GetButton(12).RootUIComp);
        this.MiddleCenterBtn.SetFunction(this.OnMiddleCenterBtnClick)
    }
    _Gf()
    {

        this.LayoutContext = new WorldMapSecondaryUiContext_1.WorldMapSecondaryUiContext;
        this.LayoutContext.TrackButtonItem = this.LeftConfirmBtn;
        this.LayoutContext.MapTipsActivateTipPanel = this.MapTipsActivateTipPanel
    }
    async uGf(t)
    {

        this.AutoPilotContext = new WorldMapSecondaryUiAutoPilotContext_1.WorldMapSecondaryUiAutoPilotContext(t);
        this.AutoPilotContext.SetCloseSecondaryUiFunction(this.Close);
        this.AutoPilotContext.SetDownStateBtnRoot(this.GetItem(15));
        this.AutoPilotContext.SetUiParent(this.GetItem(14));
        this.AutoPilotContext.RefreshPanelCallback = this.PKt, await this.AutoPilotContext.InitAutoPilotUi()
    }
    OnStart()
    {

        this.RootItem.SetRaycastTarget(!1);
        this.SetDelBtnActive(!1)
    }
    OnBeforeDestroy()
    {

        this.LeftConfirmBtn.Destroy();
        this.RightConfirmBtn.Destroy();
        this.MiddleCenterBtn.Destroy()
    }
    SetupWorldMapSecondaryUiLayout()
    {

        this.MapTipsActivateTipPanel.SetUiActive(!1);
        this.AutoPilotContext?.SetMap(this.Map);
        this.AutoPilotContext?.SetDownStateBtnRootActive(!0);
        this.AutoPilotContext?.SetAutoPilotNavBtnActive(!1);
        this.AutoPilotContext?.RefreshAutoPilotTrackBtnGroup(!1)
    }
    SetDelBtnActive(t)
    {

        this.GetButton(10).RootUIComp.SetUIActive(t)
    }
    SetDelBtnSelfInteractive(t)
    {

        this.GetButton(10).SetSelfInteractive(t)
    }
    OnAfterShowWorldMapSecondaryUi()
    {

        this.AutoPilotContext?.UpdateAutoPilotState()
    }
    OnRefreshPanel(t)
    {}
}
exports.WorldMapSecondaryUiLayoutB = WorldMapSecondaryUiLayoutB;
//# sourceMappingURL=WorldMapSecondaryUiLayoutB.js.map
