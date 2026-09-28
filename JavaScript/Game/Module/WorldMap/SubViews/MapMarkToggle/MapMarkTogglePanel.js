"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MapMarkTogglePanel = void 0;
const UE = require("ue");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
ModelManager_1 = require("../../../../Manager/ModelManager");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
WorldMapSecondaryUi_1 = require("../../ViewComponent/WorldMapSecondaryUi");
MapMarkToggleItem_1 = require("../MapMarkToggle/MapMarkToggleItem");
MapMarkProgressItem_1 = require("./MapMarkProgressItem");
class MapMarkTogglePanel extends WorldMapSecondaryUi_1.WorldMapSecondaryUi
{
    constructor()
    {
        super(...arguments);
        this.zJa = void 0;
        this.bNl = void 0;
        this.m_d = void 0;
        this.qNl = () =>
        {
            return ModelManager_1.ModelManager.WorldMapModel.CustomMarksIsShow ? 1 : 0
        };
        this.GNl = e => ModelManager_1.ModelManager.WorldMapModel.SetCustomMarksShow(1 === e);
        this.kNl = () =>
        {
            return ModelManager_1.ModelManager.WorldMapModel.CompletedPlayPointMarkIsShow ? 1 : 0
        };
        this.ONl = e => ModelManager_1.ModelManager.WorldMapModel.SetCompletedPlayPointMarkShow(1 === e);
        this.f_d = e =>
        {
            ModelManager_1.ModelManager.WorldMapModel?.SetJoystickClickMultiplier(e)
        }
    }
    GetResourceId()
    {
        return "UiView_MapPopupAssistant"
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIVerticalLayout], [2, UE.UIItem], [3, UE.UIVerticalLayout], [4, UE.UIItem]]
    }
    OnStart()
    {
        this.zJa = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.zJa.SetCloseCallBack(this.Close);
        this.bNl = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), () => new MapMarkToggleItem_1.MapMarkToggleItem);
        this.m_d = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), () => new MapMarkProgressItem_1.MapMarkProgressItem)
    }
    async OnBeforeShowWorldMapSecondaryUiAsync(e, a)
    {
        e = e ?? this.NNl();
        a = a ?? this.g_d();
        this.GetVerticalLayout(1)?.RootUIComp?.SetUIActive(0 < e.length), await Promise.all([this.bNl?.RefreshByDataAsync(e);
this.m_d?.RefreshByDataAsync(a)])
    }
    OnShowWorldMapSecondaryUi()
    {}
    OnCloseWorldMapSecondaryUi()
    {}
    OnBeforeDestroy()
    {
        this.zJa = void 0;
        this.bNl = void 0
    }
    GetNeedBgItem()
    {
        return !0
    }
    NNl()
    {
        var e = [];
        return e.push(
        {
            NameId: "CustomMark_Text",
            GetToggleResultCallback: this.qNl,
            SetToggleStateCallback: this.GNl
        }), e.push(
        {
            NameId: "CompletedGamePlayPoints_Text",
            GetToggleResultCallback: this.kNl,
            SetToggleStateCallback: this.ONl
        }), ModelManager_1.ModelManager.RecallQuestModel?.IsInRecallInstance() ? e.filter(e => !0 === e.ShowInRecallInstance) : e
    }
    g_d()
    {
        return [
        {
            NameId: "GamePadMark_Text",
            Progress: ModelManager_1.ModelManager.WorldMapModel.JoystickClickMultiplier,
            ProgressMax: CommonParamById_1.configCommonParamById.GetFloatConfig("MapJoystickClickMaxMultiplier"),
            ProgressMin: 0,
            SetProgressCallback: this.f_d
        }]
    }
}
exports.MapMarkTogglePanel = MapMarkTogglePanel;
//# sourceMappingURL=MapMarkTogglePanel.js.map
