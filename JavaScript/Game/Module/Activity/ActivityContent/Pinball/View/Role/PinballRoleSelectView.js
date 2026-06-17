"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRoleSelectView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem"),
    FilterSortEntrance_1 = require("../../../../../Common/FilterSort/FilterSortEntrance"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../../../Util/ScrollView/LoopScrollView"),
    PinballRoleSpineItem_1 = require("../PinballRoleSpineItem"),
    PinballRoleBdItem_1 = require("./PinballRoleBdItem"),
    PinballRoleSelectGridItem_1 = require("./PinballRoleSelectGridItem");
class PinballRoleSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OpenData = void 0, this.AllGridDataList = [], this.CurShowGridDataList = [],
            this.SelectedIndex = -1, this.SelectedRoleId = 0, this.SelectedRoleData = void 0, this.CaptionItem =
            void 0, this.RoleScrollView = void 0, this.RoleSpineItem = void 0, this.BdItem = void 0, this
            .FilterSortEntrance = void 0, this.Hlo = (i, t, e) => {
                this.CurShowGridDataList = i, this.SelectedIndex = this.CurShowGridDataList.findIndex(i => i
                    .RoleData.GetId() === this.SelectedRoleId), t || this.RoleScrollView.RefreshByData(this
                    .CurShowGridDataList, !1, void 0, !0)
            }, this.E$C = () => {
                var i = new PinballRoleSelectGridItem_1.PinballRoleSelectGridItem;
                return i.BindOnStateChangeCallback(this.I$C), i
            }, this.I$C = i => {
                1 === i.State && (i = i.View, this.SelectRoleByIndex(i.GridIndex))
            }, this.xpt = () => {
                this.OpenData?.OnSelectConfirm(this.SelectedRoleId), this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UITexture],
            [8, UE.UIButtonComponent],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [8, this.xpt]
        ]
    }
    async OnBeforeStartAsync() {
        this.OpenData = this.OpenParam, this.RoleScrollView = new LoopScrollView_1.LoopScrollView(this
                .GetLoopScrollViewComponent(1), this.GetItem(2)
                .GetOwner(), this.E$C, !0), this.FilterSortEntrance = new FilterSortEntrance_1
            .FilterSortEntrance(this.GetItem(9), this.Hlo), this.RoleSpineItem = new PinballRoleSpineItem_1
            .PinballRoleSpineItem, this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem, this.BdItem =
            new PinballRoleBdItem_1.PinballRoleBdItem, this.BuildAllRoleDataList(), this.FilterSortEntrance
            .UpdateData(58, this.AllGridDataList), this.SetSelectedRoleDataByRoleId(this.OpenData
                .SelectedRoleId), await Promise.all([this.RoleSpineItem.CreateThenShowByActorAsync(this.GetItem(
                        3)
                    .GetOwner()), this.CaptionItem.CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner()), this.BdItem.CreateThenShowByActorAsync(this.GetItem(5)
                    .GetOwner()), this.RoleScrollView.RefreshByDataAsync(this.CurShowGridDataList), this
                .RefreshRoleAsync()
            ])
    }
    OnBeforeShow() {
        this.RoleScrollView.ResetGridController()
    }
    BuildAllRoleDataList() {
        if (this.OpenData) {
            this.AllGridDataList.length = 0;
            var i = ModelManager_1.ModelManager.PinballModel;
            for (const h of this.OpenData.RoleDataList) {
                var t = h.GetConfig(),
                    e = h.IsLocked() ? new LguiUtil_1.TableTextArgNew(i.GetRoleNameByPinballRoleConfig(t)) :
                    new LguiUtil_1.TableTextArgNew("Pinball_Character_List_01", [h.GetLevel()]),
                    e = {
                        Type: 1,
                        Id: h.GetId(),
                        BdId: t.Bd,
                        IsLocked: h.IsLocked(),
                        IsUnavailable: h.IsLocked(),
                        BottomText: e
                    },
                    s = this.OpenData.FormationRoleIds,
                    s = s ? s.indexOf(h.GetId()) : -1,
                    e = {
                        RoleData: h,
                        ItemData: e,
                        ClassIdList: t.PinballClass,
                        IsSelected: !1,
                        FormationIndex: s
                    };
                this.AllGridDataList.push(e)
            }
        }
    }
    SetSelectedRoleDataByRoleId(t) {
        var i = this.CurShowGridDataList.findIndex(i => i.RoleData.GetId() === t);
        return !(i < 0) && this.SetSelectedRoleDataByIndex(i)
    }
    SetSelectedRoleDataByIndex(i) {
        return !(i < 0 || i >= this.CurShowGridDataList.length || this.CurShowGridDataList[i].IsSelected) && (
            this.SelectedRoleData && (this.SelectedRoleData.IsSelected = !1), this.SelectedIndex = i, this
            .SelectedRoleData = this.CurShowGridDataList[i], this.SelectedRoleId = this.SelectedRoleData
            .RoleData.GetId(), this.CurShowGridDataList[i].IsSelected = !0)
    }
    SelectRoleByIndex(i) {
        var t = this.SelectedIndex;
        this.SetSelectedRoleDataByIndex(i) && (0 <= t && t < this.CurShowGridDataList.length && this
            .RoleScrollView.UnsafeGetGridProxy(t)
            ?.RefreshSelectedState(!1), this.RefreshRole(), this.UiViewSequence?.PlayOrReplaySequenceByName(
                "Switch"))
    }
    SelectRoleByRoleId(t) {
        var i = this.CurShowGridDataList.findIndex(i => i.RoleData.GetId() === t);
        i < 0 || this.SelectRoleByIndex(i)
    }
    RefreshRole() {
        if (!(this.SelectedIndex < 0 || this.SelectedIndex >= this.CurShowGridDataList.length)) {
            const t = this.CurShowGridDataList[this.SelectedIndex];
            var i = new UiAsyncTask_1.UiAsyncTask("RefreshRole", async () => {
                await this.RefreshRoleByRoleDataAsync(t)
            });
            this.RunAsyncTask(i)
        }
    }
    async RefreshRoleAsync() {
        var i;
        this.SelectedIndex < 0 || this.SelectedIndex >= this.CurShowGridDataList.length || (i = this
            .CurShowGridDataList[this.SelectedIndex], await this.RefreshRoleByRoleDataAsync(i))
    }
    async RefreshRoleByRoleDataAsync(i) {
        var t, e, i = i.RoleData,
            s = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(i.GetId());
        s && (e = ModelManager_1.ModelManager.PinballModel.GetRoleNameByPinballRoleConfig(s), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(4), e), e = i.IsLocked(), t = this.GetText(6), e ?
            LguiUtil_1.LguiUtil.SetLocalTextNew(t, "Pinball_Character_List_02") : LguiUtil_1.LguiUtil
            .SetLocalTextNew(t, "Pinball_Character_List_01", i.GetLevel()), this.BdItem?.RefreshByBdId(s
            .Bd), e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballBdConfigById(s.Bd),
            await Promise.all([this.RoleSpineItem?.RefreshRoleAsync(i.GetId()), this.SetTextureAsync(e
                .BigIcon, this.GetTexture(7))]))
    }
}
exports.PinballRoleSelectView = PinballRoleSelectView;
//# sourceMappingURL=PinballRoleSelectView.js.map
