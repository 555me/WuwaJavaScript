"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballMonsterDetailView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem"),
    MediaPlayer_1 = require("../../../../../Common/MediaPlayer"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    MultiTemplateScrollView_1 = require("../../../../../Util/ScrollView/MultiTemplateScrollView"),
    PinballItemSyncMonsterGridView_1 = require("../Item/PinballItemSyncMonsterGridView"),
    PinballRoleClassItem_1 = require("../Role/PinballRoleClassItem"),
    PinballMonsterRiskTypeTitleItem_1 = require("./PinballMonsterRiskTypeTitleItem"),
    PinballMonsterSkillTabItem_1 = require("./PinballMonsterSkillTabItem");
class PinballMonsterDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.LevelId = 0, this.SelectedGridIndex = -1, this.SelectedGridData = void 0, this
            .SelectedMonsterTypeConfig = void 0, this.SelectedSkillIndex = -1, this.GridDataList = [], this
            .TitleDataMap = new Map, this.MonsterDataMap = new Map, this.SkillTabItemDataList = [], this
            .SkillConfigList = [], this.Ktp = ["Pinball_Monster_SkillName01", "Pinball_Monster_SkillName02",
                "Pinball_Monster_SkillName03"
            ], this.wNo = void 0, this.GridScrollView = void 0, this.SkillLayout = void 0, this.BdItem = void 0,
            this.CaptionItem = void 0, this.Gvp = !1, this.Qtp = i => {
                1 === i.State && (i = i.View, this.SelectGrid(i.GridIndex))
            }, this.Xtp = i => {
                this.SelectSkill(i)
            }, this.vtu = () => new PinballMonsterSkillTabItem_1.PinballMonsterSkillTabItem, this.I5t = () => {
                this.CloseMe()
            }, this.Wpu = (i, t) => {
                "Switch02" === i && "Switch02" === t && this.Gvp && (this.RefreshSkillInfo(), this.Gvp = !1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIMultiTemplateScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UILayoutBase],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UITexture],
            [10, UE.SpineSkeletonAnimationComponent],
            [11, UE.UITexture],
            [12, UE.UIScrollViewWithScrollbarComponent],
            [13, UE.UIText],
            [14, UE.UISprite]
        ]
    }
    async OnBeforeStartAsync() {
        this.LevelId = this.OpenParam, this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem, this.wNo =
            new MediaPlayer_1.MediaPlayer(this.GetTexture(11)), this.GridScrollView =
            new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(1)),
            this.SkillLayout = new GenericLayout_1.GenericLayout(this.GetLayoutBase(6), this.vtu), this.BdItem =
            new PinballRoleClassItem_1.PinballRoleClassItem, await Promise.all([this.BdItem
                .CreateThenShowByActorAsync(this.GetItem(5)
                    .GetOwner()), this.CaptionItem.CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner())
            ]), this.CaptionItem.SetCloseCallBack(this.I5t), this.UpdateGridDataList(), this
            .SetSelectedGridData(1), this.RefreshGrids(), this.RefreshMonsterInfo(), this.RootActor
            .OnSequencePlayEvent.Bind(this.Wpu)
    }
    OnBeforeShow() {
        this.UiViewSequence?.PlayOrReplaySequenceByName("Switch01")
    }
    UpdateGridDataList() {
        var i = ModelManager_1.ModelManager.PinballModel.CollectMonsterTypesByLevel(this.LevelId),
            t = this.SelectedGridData?.Data.ItemData.Id ?? 0;
        for (const l of i) {
            var e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballMonsterTypeConfigById(l)
                .RiskType;
            this.TitleDataMap.has(e) || (s = ConfigManager_1.ConfigManager.PinballConfig
                .GetPinballMonsterRiskTypeConfigById(e), s = new PinballMonsterRiskTypeTitleItem_1
                .PinballMonsterRiskTypeTitleGridData(s), this.TitleDataMap.set(e, s));
            let i = this.MonsterDataMap.get(e);
            i || (i = [], this.MonsterDataMap.set(e, i));
            var s = {
                    ItemData: {
                        Type: 3,
                        Id: l
                    },
                    IsSelected: l === t,
                    OnStateChangeDelegate: this.Qtp
                },
                e = new PinballItemSyncMonsterGridView_1.PinballMonsterMultiTemplateGridData(s);
            i.push(e)
        }
        for (const r of this.MonsterDataMap.values()) r.sort((i, t) => i.Data.ItemData.Id - t.Data.ItemData.Id);
        i = Array.from(this.TitleDataMap.keys());
        i.sort((i, t) => t - i);
        for (const n of i) {
            var h = this.MonsterDataMap.get(n),
                a = this.TitleDataMap.get(n);
            this.GridDataList.push(a), this.GridDataList.push(...h)
        }
    }
    SetSelectedGridData(i) {
        var t;
        i < 0 || i >= this.GridDataList.length || ((t = this.SelectedGridData) && (t.Data.IsSelected = !1), this
            .SelectedGridIndex = i, t = this.GridDataList[i], (this.SelectedGridData = t)
            .Data.IsSelected = !0, this.SelectedSkillIndex = -1, i = t.Data.ItemData.Id, this
            .SelectedMonsterTypeConfig = ConfigManager_1.ConfigManager.PinballConfig
            .GetPinballMonsterTypeConfigById(i), this.UpdateSkillDataList(), this.SetSelectedSkillIndex(0))
    }
    UpdateSkillDataList() {
        if (this.SelectedGridData && this.SelectedMonsterTypeConfig) {
            this.SkillConfigList.length = 0, this.SkillTabItemDataList.length = 0;
            var t = this.SelectedMonsterTypeConfig.DisplayedSkillList;
            if (!(t.length < 0))
                for (let i = 0; i < t.length; i++) {
                    var e = t[i],
                        e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballMonsterSkillDisplayConfigById(
                            e),
                        e = (this.SkillConfigList.push(e), {
                            IsSelected: i === this.SelectedSkillIndex,
                            Name: this.Ktp[i],
                            OnSelected: this.Xtp
                        });
                    this.SkillTabItemDataList.push(e)
                }
        }
    }
    SetSelectedSkillIndex(i) {
        var t;
        i < 0 || i >= this.SkillTabItemDataList.length || (-1 !== (t = this.SelectedSkillIndex) && (this
                .SkillTabItemDataList[t].IsSelected = !1), this.SelectedSkillIndex = i, this
            .SkillTabItemDataList[i].IsSelected = !0)
    }
    RefreshGrids() {
        var i = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.GridDataList);
        this.GridScrollView?.RefreshByData(i)
    }
    SelectGrid(i) {
        var t = this.SelectedGridIndex;
        t !== i && (this.SetSelectedGridData(i), -1 !== t && (this.GridScrollView?.GetProxyByGridIndex(t))
            .RefreshToggleState(!1), (this.GridScrollView?.GetProxyByGridIndex(i))
            .RefreshToggleState(!1), this.RefreshMonsterInfo(), this.UiViewSequence
            ?.PlayOrReplaySequenceByName("Switch01"))
    }
    SelectSkill(i) {
        var t;
        i < 0 || i >= this.SkillConfigList.length || (t = this.SelectedSkillIndex, this.SetSelectedSkillIndex(
            i), -1 !== t && this.SkillLayout?.GetLayoutItemByIndex(t)
            ?.RefreshToggle(!1), this.SkillLayout?.GetLayoutItemByIndex(i)
            ?.RefreshToggle(!1), this.Gvp = !0, this.UiViewSequence?.PlayOrReplaySequenceByName("Switch02"))
    }
    RefreshMonsterInfo() {
        var i;
        this.SelectedGridData && this.SelectedMonsterTypeConfig && (LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(4), this.SelectedMonsterTypeConfig.Name), i = ConfigManager_1.ConfigManager
            .PinballConfig.GetPinballMonsterRiskTypeConfigById(this.SelectedMonsterTypeConfig.RiskType),
            this.SetSpriteByPath(i.Icon1, this.GetSprite(14), !1), (i = this.SelectedMonsterTypeConfig
                .RecommendBd) ? (this.BdItem.SetUiActive(!0), i = {
                Name: (i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballBdConfigById(i))
                    .BdName,
                IconPath: i.Icon,
                BgColor: i.BgColor
            }, this.BdItem.Refresh(i)) : this.BdItem.SetUiActive(!1), i = 0 < this.SkillConfigList.length,
            this.GetLayoutBase(6)
            .RootUIComp.SetUIActive(i), this.GetItem(8)
            .SetUIActive(!i), this.GetTexture(11)
            .SetUIActive(i), i ? (this.SkillLayout?.RefreshByData(this.SkillTabItemDataList), this
                .RefreshSkillInfo()) : this.RefreshNormalMonsterInfo())
    }
    RefreshSkillInfo() {
        var i;
        this.SelectedGridData && (i = this.SkillConfigList[this.SelectedSkillIndex], LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(13), i.Desc), this.wNo.PlayVideo(i.VideoName, i.VideoPath, !0))
    }
    RefreshNormalMonsterInfo() {
        var i;
        this.SelectedGridData && this.SelectedMonsterTypeConfig && (LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(13), this.SelectedMonsterTypeConfig.Desc), i = this.GetSpine(10), this
            .SetSpineAssetByPath(this.SelectedMonsterTypeConfig.SpineAtlasPath, this
                .SelectedMonsterTypeConfig.SpineSkeletonDataPath, i), this.SetTextureByPath(this
                .SelectedMonsterTypeConfig.SpineBg, this.GetTexture(9)))
    }
    OnBeforeDestroy() {
        this.wNo?.Clear(), this.wNo = void 0
    }
}
exports.PinballMonsterDetailView = PinballMonsterDetailView;
//# sourceMappingURL=PinballMonsterDetailView.js.map
