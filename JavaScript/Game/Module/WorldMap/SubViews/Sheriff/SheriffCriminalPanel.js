"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffCriminalPanel = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    WorldMapSecondaryUi_1 = require("../../ViewComponent/WorldMapSecondaryUi"),
    SheriffCriminalListItem_1 = require("./SheriffCriminalListItem"),
    SheriffPopupRightItem_1 = require("./SheriffPopupRightItem");
class SheriffCriminalPanel extends WorldMapSecondaryUi_1.WorldMapSecondaryUi {
    constructor() {
        super(...arguments), this.UiBgItem = void 0, this.Spt = void 0, this.V2e = () => {
            var e = new SheriffCriminalListItem_1.SheriffCriminalListItem;
            return e.ClickCallBack = this.WI0, e
        }, this.WI0 = e => {
            const i = ModelManager_1.ModelManager.SheriffModel.GetAnomalyInfo(e.AnomalyId);
            i && (0 === i.State ? ActivityControllerHolder_1.ActivityControllerHolder.SheriffController
                ?.OpenAnomalyConditionView(e.AnomalyId) : this.Close(() => {
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapNavigate, {
                        MarkId: i.MarkId,
                        MarkType: 49,
                        Focal: !0
                    })
                }))
        }
    }
    GetResourceId() {
        return "UiItem_SkyEyeMapNpcPopup"
    }
    GetPopupRightItem() {
        return new SheriffPopupRightItem_1.SheriffPopupRightItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e, i;
        this.ryi(), this.UiBgItem && (await this.UiBgItem.CreateByResourceIdAsync("UiView_SkyEyeMapMain", this
                .ParentUiItem, this.UsePool), e = this.GetOriginalActor()
            .GetComponentByClass(UE.UIItem.StaticClass()), this.UiBgItem.AttachItem(e, this.GetRootItem()),
            this.UiBgItem.SetPopupViewBase(), this.UiBgItem.OverrideBackBtnCallBack(this.Close), e =
            ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath("SP_IconMapMonster"), this
            .UiBgItem.SetTitleIcon(e), i = (e = ModelManager_1.ModelManager.SheriffModel
                .GetCriminalProgress())
            .ArrestedCount, e = e.TotalCount, i = StringUtils_1.StringUtils.Format(MultiTextLang_1
                .configMultiTextLang.GetLocalTextNew("FunctionMap_Content_1"), i.toString(), e.toString()),
            this.UiBgItem.SetTitleText(i), this.AddChild(this.UiBgItem))
    }
    ryi() {
        this.Spt = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0), this.GetItem(1)
            .GetOwner(), this.V2e)
    }
    OnShowWorldMapSecondaryUi(e) {
        e = ModelManager_1.ModelManager.SheriffModel.GetCriminalList(e);
        e.sort((e, i) => this.KI0(e, i)), this.Spt?.RefreshByData(e)
    }
    KI0(e, i) {
        var r = ModelManager_1.ModelManager.SheriffModel.GetAnomalyInfo(e.AnomalyId),
            t = ModelManager_1.ModelManager.SheriffModel.GetAnomalyInfo(i.AnomalyId),
            n = this.QI0(r?.State),
            o = this.QI0(t?.State);
        return n !== o ? n - o : 0 === n && r && t && r.Progress !== t.Progress ? t.Progress - r.Progress : (o =
            ConfigManager_1.ConfigManager.SheriffConfig?.GetCriminalConfigById(e.CriminalId)
            ?.Priority ?? 0, (ConfigManager_1.ConfigManager.SheriffConfig?.GetCriminalConfigById(i
                    .CriminalId)
                ?.Priority ?? 0) - o)
    }
    QI0(e) {
        switch (e) {
            case 2:
            case 3:
            case 4:
                return 0;
            case 1:
                return 1;
            case 0:
                return 2;
            case 5:
                return 3;
            default:
                return 4
        }
    }
}
exports.SheriffCriminalPanel = SheriffCriminalPanel;
//# sourceMappingURL=SheriffCriminalPanel.js.map
