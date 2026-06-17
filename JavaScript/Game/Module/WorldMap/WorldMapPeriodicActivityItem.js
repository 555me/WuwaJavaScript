"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WorldMapPeriodicActivityItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase");
class WorldMapPeriodicActivityItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.aPi = !1, this.ShowMode = 0, this.krh = !1, this.sMd = void 0, this.YP =
    () => {
            this.sMd?.()
        }, this._am = () => {
            ModelManager_1.ModelManager.WorldMapModel.ActivityListData[0].OnClickCb(), ModelManager_1
                .ModelManager.WorldMapModel.UpdateActivityListItemData(!1), this.RefreshRedPoint()
        }, this.RefreshWorldMapSelfShow = e => {
            0 === e ? this.RefreshView() : this.SetUiActive(!1)
        }, this.SetWorldMapSelfShow = e => {
            this.ShowMode = e
        }
    }
    async Init(e) {
        await this.CreateThenShowByActorAsync(e.GetOwner())
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [7, UE.UISprite],
            [3, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [1, UE.UIText],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this._am],
            [2, this.YP]
        ]
    }
    SetShowState(e) {
        this.aPi = e
    }
    GetCurrentShowState() {
        return this.aPi
    }
    Refresh(e) {
        this.krh = e, this.RefreshView()
    }
    SetOnClickBtnCb(e) {
        this.sMd = e
    }
    RefreshView() {
        var e = ModelManager_1.ModelManager.WorldMapModel.ActivityListData;
        0 === e.length ? this.GetRootItem()
            .SetUIActive(!1) : (this.krh ? this.GetRootItem()
                .SetUIActive(!0) : this.GetRootItem()
                .SetUIActive(!1), e = e[0], this.GetText(1)
                .SetText(e.CurrentNum + "/" + e.TotalNum), e = ConfigManager_1.ConfigManager.MapConfig
                .GetMapPeriodicActivityConfig(e.Id), this.SetSpriteByPath(e.IconPath, this.GetSprite(7), !1),
                this.RefreshRedPoint())
    }
    RefreshRedPoint() {
        this.GetItem(9)
            .SetUIActive(ModelManager_1.ModelManager.WorldMapModel.ActivityListData.some(e => e.RedPoint))
    }
}
exports.WorldMapPeriodicActivityItem = WorldMapPeriodicActivityItem;
//# sourceMappingURL=WorldMapPeriodicActivityItem.js.map
