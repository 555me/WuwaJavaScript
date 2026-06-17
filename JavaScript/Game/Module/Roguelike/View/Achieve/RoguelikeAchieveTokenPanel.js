"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoguelikeAchieveTokenPanel = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
RoguelikeAchieveDefine_1 = require("./RoguelikeAchieveDefine");
RoguelikeAchieveSmallTokenGrid_1 = require("./RoguelikeAchieveSmallTokenGrid");
class RoguelikeAchieveTokenPanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.xZp = void 0;
        this.dZp = void 0;
        this.HLn = void 0;
        this.LZp = () =>
        {

            this.dZp?.RoguelikeInfo && ControllerHolder_1.ControllerHolder.RoguelikeController.OpenRogueInfoView(this.dZp.RoguelikeInfo, !1, !1, 1)
        };
        this.BZp = () => new RoguelikeAchieveSmallTokenGrid_1.RoguelikeAchieveSmallTokenGrid;
        this.Iap = (e, i) =>
        {

            e = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueBuffConfig(e.ConfigId)?.Quality;
            i = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueBuffConfig(i.ConfigId)?.Quality;
            return void 0 === e || void 0 === i ? 0 : i - e
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIHorizontalLayout], [4, UE.UIItem], [5, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.LZp]]
    }
    OnStart()
    {

        this.xZp = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3); this.BZp; this.GetItem(4).GetOwner());
        this.SetUiActive(!1);
        this.GetButton(0)?.SetSelfInteractive(!1);
        this.kZp([])
    }
    OnBeforeDestroy()
    {

        this.xZp = void 0;
        this.dZp = void 0;
        this.HLn = void 0
    }
    SetViewModel(e)
    {

        this.HLn = e;
        this.GetButton(0)?.SetSelfInteractive(void 0 !== this.dZp)
    }
    Refresh(e)
    {

        (this.dZp = e)?.HasData ? (e = e.RoguelikeInfo; e = this.qZp(e.BuffEntryList); this.GetButton(0)?.SetSelfInteractive(void 0 !== this.HLn); this.GetText(2).SetText(e.length.toString()); this.GetItem(5).SetUIActive(e.length > RoguelikeAchieveDefine_1.ROGUELIKE_ACHIEVE_TOKEN_PANEL_MORE_THRESHOLD); this.kZp(e); this.SetUiActive(!0)) : this.SetUiActive(!1)
    }
    kZp(e)
    {

        this.xZp?.RefreshByData(e)
    }
    qZp(e)
    {

        return [...e].sort(this.Iap)
    }
}
exports.RoguelikeAchieveTokenPanel = RoguelikeAchieveTokenPanel;
//# sourceMappingURL=RoguelikeAchieveTokenPanel.js.map
