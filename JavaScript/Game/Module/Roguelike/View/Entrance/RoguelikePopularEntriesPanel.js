"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikePopularEntriesPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    RoguelikePopularEntriesGroup_1 = require("./RoguelikePopularEntriesGroup"),
    RoguelikePopularEntryTypeItem_1 = require("./RoguelikePopularEntryTypeItem");
class RoguelikePopularEntriesPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.uDC = void 0, this.cDC = void 0, this.SPe = void 0, this.dDC = () => {
            var e = new RoguelikePopularEntriesGroup_1.RoguelikePopularEntriesGroup;
            return e.IsLastGroup = this.mDC, e
        }, this.gDC = () => {
            return new RoguelikePopularEntryTypeItem_1.RoguelikePopularEntryTypeItem
        }, this.mDC = e => e === ModelManager_1.ModelManager.RoguelikeModel.GetEntranceViewModel().EntriesDataGroupList.length - 1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIVerticalLayout],
            [1, UE.UIItem],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIItem],
            [4, UE.UITexture],
            [5, UE.UITexture],
            [6, UE.UISprite],
            [7, UE.UIText],
            [8, UE.UITexture],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIText],
            [13, UE.UIText],
            [14, UE.UINiagara],
            [15, UE.UIItem],
            [16, UE.UISprite]
        ]
    }
    async OnBeforeStartAsync() {
        this.uDC = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), this.dDC, void 0, !0), this.cDC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0), this.gDC), await Promise.all([this.cDC.RefreshByDataAsync([1, 2, 3]), this.uDC.RefreshByDataAsync(ModelManager_1.ModelManager.RoguelikeModel.GetEntranceViewModel().EntriesDataGroupList)]), this.GetUiNiagara(14).SetUIActive(!0), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(15))
    }
    Refresh(e) {
        e.CurrentSelectEntryData && this.RefreshSelectEntry(e, e.CurrentSelectEntryData)
    }
    ScrollToGroup(e) {
        e = this.uDC.GetItemByKey(e);
        e && this.uDC.LateScrollTo(e, void 0, !0)
    }
    RefreshSelectEntry(e, i, t = !1) {
        var r = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueHotEntryTypeConfig(i.Type),
            s = UE.Color.FromHex(r.DescRingColor),
            s = (this.GetTexture(4)?.SetColor(s), this.SetTextureByPath(r.Icon, this.GetTexture(8)), this.GetText(9)),
            o = (LguiUtil_1.LguiUtil.SetLocalTextNew(s, r.Name), UE.Color.FromHex(r.NameColor)),
            s = (s.SetColor(o), this.GetSprite(16)),
            o = (this.SetSpriteByPath(r.FrameIcon, s, !1), this.GetText(12)),
            r = e.GetEntryDataActiveState(i),
            s = e.EntriesDataGroupMap.get(i.GroupId).IsUnlock ? r ? "RogueHotEntry_Activate" : "RogueHotEntry_Unactivate" : "RogueHotEntry_Lock",
            e = (LguiUtil_1.LguiUtil.SetLocalTextNew(o, s), o.SetChangeColor(!r, o.changeColor), this.GetItem(10).SetUIActive(!r), this.GetItem(11).SetUIActive(r), i.GetConfig()),
            s = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(13), e.Desc, ...e.DescParam), e.Icon),
            o = s.includes("Atlas"),
            r = this.GetTexture(5),
            i = (r.SetUIActive(!o), this.GetSprite(6));
        i.SetUIActive(o), o ? this.SetSpriteByPath(s, i, !1) : this.SetTextureByPath(s, r), t && (this.GetUiNiagara(14).ActivateSystem(!0), this.SPe.PlayOrReplaySequenceByName("Sle"))
    }
}
exports.RoguelikePopularEntriesPanel = RoguelikePopularEntriesPanel;
//# sourceMappingURL=RoguelikePopularEntriesPanel.js.map