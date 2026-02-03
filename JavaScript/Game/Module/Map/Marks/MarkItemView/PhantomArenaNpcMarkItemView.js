"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaNpcMarkItemView = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager"),
    ConfigMarkItemView_1 = require("../../../Map/Marks/MarkItemView/ConfigMarkItemView"),
    PhantomArenaMapNpcUi_1 = require("../SubPanel/PhantomArenaMapNpcUi"),
    PhantomArenaNpcMarkItemSelectHandle_1 = require("./Handles/PhantomArenaNpcMarkItemSelectHandle");
class PhantomArenaNpcMarkItemView extends ConfigMarkItemView_1.ConfigMarkItemView {
    constructor(e) {
        super(e), this.csf = void 0
    }
    async OnBeforeStartAsync() {
        this.csf = new PhantomArenaMapNpcUi_1.PhantomArenaMapNpcUi, await this.csf.CreateThenShowByResourceIdAsync("UiItem_SoundRemnantArenaNpc", this.RootItem), this.GetItem(0)?.SetUIActive(!0), this.csf?.SetActive(!1)
    }
    OnSafeUpdate(e, t, a) {
        ModelManager_1.ModelManager.MapModel?.IsExtraUiMarkTypeVisible(this.Holder.MapType, this.Holder.MarkType) ?? !1 ? (this.GetItem(0)?.SetUIActive(!1), this.csf?.SetData(this.Holder.MarkId), this.csf?.SetActive(!0)) : (this.GetItem(0)?.SetUIActive(!0), this.csf?.SetActive(!1))
    }
    CreateSelectHandle(e) {
        return new PhantomArenaNpcMarkItemSelectHandle_1.PhantomArenaNpcMarkItemSelectHandle(e)
    }
    GetIconItem() {
        return this.csf?.GetRootItem()
    }
}
exports.PhantomArenaNpcMarkItemView = PhantomArenaNpcMarkItemView;
//# sourceMappingURL=PhantomArenaNpcMarkItemView.js.map