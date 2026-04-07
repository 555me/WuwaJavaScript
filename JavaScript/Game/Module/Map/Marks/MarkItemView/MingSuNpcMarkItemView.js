"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MingSuNpcMarkItemView = void 0;
const UE = require("ue"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    ConfigMarkItemView_1 = require("./ConfigMarkItemView"),
    MingSuNpcTopRightIconHandle_1 = require("./Handles/MingSuNpcTopRightIconHandle");
class MingSuNpcMarkItemView extends ConfigMarkItemView_1.ConfigMarkItemView {
    constructor(e) {
        super(e), this.D5C = new NpcIconPanel
    }
    async OnBeforeStartAsync() {
        await this.D5C.CreateByResourceIdAsync("UiItem_MarkNpc", this.RootItem)
    }
    OnViewInitialize() {
        super.OnViewInitialize();
        var e = this.Holder;
        12 !== e.MarkConfig.RelativeSubType && 11 !== e.MarkConfig.RelativeSubType || (this.D5C.SetIcon(e.IconPath), this.IsShowIcon = !1), 12 === e.MarkConfig.RelativeSubType && this.p9_()
    }
    p9_() {
        var e;
        this.Holder.MarkId && ((e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MapNPCMarkShowSeq) ?? new Set).has(this.Holder.MarkId) || (this.D5C.PlaySequence(), e.add(this.Holder.MarkId)), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MapNPCMarkShowSeq, e))
    }
    CreateTopRightHandle(e) {
        return new MingSuNpcTopRightIconHandle_1.MingSuNpcTopRightIconHandle(e)
    }
}
exports.MingSuNpcMarkItemView = MingSuNpcMarkItemView;
class NpcIconPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.CRi = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite]
        ]
    }
    OnStart() {
        this.CRi = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    SetIcon(e) {
        this.SetSpriteByPath(e, this.GetSprite(1), !1)
    }
    PlaySequence() {
        this.CRi?.PlayLevelSequenceByName("Start")
    }
}
//# sourceMappingURL=MingSuNpcMarkItemView.js.map