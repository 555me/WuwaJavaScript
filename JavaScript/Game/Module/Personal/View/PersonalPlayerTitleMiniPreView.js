"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PersonalPlayerTitleMiniPreView = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    PlayerTitleItem_1 = require("../../Common/PlayerTitleItem");
class PersonalPlayerTitleMiniPreView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.rhc = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.GetItem(4);
        this.rhc = new PlayerTitleItem_1.PlayerTitleItem, this.rhc.SetIsPreview(!0), await this.rhc
            .CreateThenShowByActorAsync(e.GetOwner())
    }
    RefreshView(e) {
        var r;
        e && (r = ModelManager_1.ModelManager.PersonalModel.GetSex(), this.rhc.Refresh(e.PlayerTitleId, e
            .StarLevel, r))
    }
}
exports.PersonalPlayerTitleMiniPreView = PersonalPlayerTitleMiniPreView;
//# sourceMappingURL=PersonalPlayerTitleMiniPreView.js.map
