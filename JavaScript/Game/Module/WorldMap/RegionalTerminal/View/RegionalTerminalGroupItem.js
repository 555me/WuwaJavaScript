"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RegionalTerminalGroupItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RegionalTerminalGameplayItem_1 = require("./RegionalTerminalGameplayItem");
class RegionalTerminalGroupItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.SPe = void 0, this.Pe = void 0, this.rJm = void 0, this.vIl = !1, this
            .OnClickToggleCallBack = void 0, this.IsToggleSelectOnCallBack = void 0, this.Wpu = (e, t) => {
                "Start" === e && "Start" === t && this.rJm?.PlayGridAnim()
            }, this.uJm = () => {
                var e = new RegionalTerminalGameplayItem_1.RegionalTerminalGameplayItem;
                return e.OnClickToggleCallBack = this.kqe, e.IsToggleSelectOn = this.fJm, e
            }, this.kqe = (e, t) => {
                this.OnClickToggleCallBack?.(e, t, this.Pe.GroupId)
            }, this.fJm = e => this.IsToggleSelectOnCallBack?.(e) ?? !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UISprite],
            [4, UE.UIGridLayout],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ]
    }
    OnStart() {
        this.rJm = new GenericLayout_1.GenericLayout(this.GetGridLayout(4), this.uJm, void 0, !0), this
            .GetGridLayout(4)
            .GetOwner()
            .OnSequencePlayEvent.Bind(this.Wpu), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this
                .RootItem), this.GetItem(6)
            .SetUIActive(!1)
    }
    async RefreshAsync(e, t, i) {
        this.Pe = e;
        e = ConfigManager_1.ConfigManager.RegionalTerminalConfig.GetAreaTerminalGroup(e.GroupId);
        this.SetTextureShowUntilLoaded(e.Icon, this.GetTexture(0)), this.SetTextureShowUntilLoaded(e.IconShadow,
                this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.Name), await this
            .rJm.RefreshByDataAsync(this.Pe.GameplayDataList.filter(e => e.GetShowState())
                .sort(ModelManager_1.ModelManager.RegionalTerminalModel.SortGameplayData))
    }
    RefreshFunctional() {
        this.rJm.GetLayoutItemList()
            .forEach(e => {
                e.RefreshFunctional()
            })
    }
    SetSelectOn(e) {
        this.vIl !== e && (this.vIl = e, this.GetItem(6)
            .SetUIActive(e), e) && this.SPe?.PlayOrReplaySequenceByName("Select")
    }
    GetGameplayItem(e) {
        return this.rJm.GetLayoutItemByKey(e)
    }
    GetKey(e, t) {
        return e.GroupId
    }
}
exports.RegionalTerminalGroupItem = RegionalTerminalGroupItem;
//# sourceMappingURL=RegionalTerminalGroupItem.js.map
