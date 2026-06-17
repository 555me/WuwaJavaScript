"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MarkSelectComponent = void 0;
const CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    MarkPanelBase_1 = require("../MarkPanelBase");
class MarkSelectComponent extends MarkPanelBase_1.MarkPanelBase {
    constructor() {
        super(...arguments), this.LevelSequencePlayer = void 0, this.LastVisibility = !1
    }
    GetSelectSequenceName() {
        return "xuanzhong"
    }
    GetUnSelectSequenceName() {
        return "Close"
    }
    OnStart() {
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    SetActive(e) {
        this.PlaySequenceAndSetActive(e)
    }
    async PlaySequenceAndSetActive(e) {
        return this.LastVisibility !== e && (this.LastVisibility = e, this.LastVisibility ? (this.RootItem
            .SetUIActive(this.LastVisibility), await this.LevelSequencePlayer.PlaySequenceAsync(this
                .GetSelectSequenceName(), new CustomPromise_1.CustomPromise)) : (await this
            .LevelSequencePlayer.PlaySequenceAsync(this.GetUnSelectSequenceName(), new CustomPromise_1
                .CustomPromise), this.RootItem.SetUIActive(this.LastVisibility))), !0
    }
}
exports.MarkSelectComponent = MarkSelectComponent;
//# sourceMappingURL=MarkSelectComponent.js.map
