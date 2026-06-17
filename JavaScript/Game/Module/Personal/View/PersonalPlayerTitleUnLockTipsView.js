"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PersonalPlayerTitleUnLockTipsView = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    PlayerTitleItem_1 = require("../../Common/PlayerTitleItem"),
    CLOSE_TIME = 4e3;
class PersonalPlayerTitleUnLockTipsView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.rhc = void 0, this.Ybe = 0, this.vNi = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.rhc = new PlayerTitleItem_1.PlayerTitleItem, this.rhc.SetIsPreview(!0), await this.rhc
            .CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())
    }
    OnStart() {
        var e, i = this.OpenParam;
        void 0 === i ? this.CloseMe() : (e = ModelManager_1.ModelManager.PersonalModel.GetSex(), this.rhc
            .Refresh(i.PlayerTitleId, i.StarLevel, e))
    }
    OnTick(e) {
        this.vNi || (this.Ybe += e, this.Ybe >= CLOSE_TIME && (this.vNi = !0, this.CloseMe()))
    }
}
exports.PersonalPlayerTitleUnLockTipsView = PersonalPlayerTitleUnLockTipsView;
//# sourceMappingURL=PersonalPlayerTitleUnLockTipsView.js.map
