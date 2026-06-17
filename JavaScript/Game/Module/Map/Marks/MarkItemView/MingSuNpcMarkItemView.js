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
        super(e), this.fHC = new NpcIconPanel
    }
    async OnBeforeStartAsync() {
        await this.fHC.CreateByResourceIdAsync("UiItem_MarkNpc", this.RootItem)
    }
    OnStart() {
        super.OnStart(), this.GetIconItem()
            ?.SetUIActive(!1), this.fHC.SetUiActive(!1)
    }
    OnViewRefresh() {
        super.OnViewRefresh();
        var e = this.Holder;
        const t = 12 === e.MarkConfig.RelativeSubType || 11 === e.MarkConfig.RelativeSubType;
        t && (this.fHC.SetIcon(e.IconPath, () => {
                this.IsShow && (this.fHC.SetUiActive(t), t) && this.p9_()
            }), this.IsShowIcon = !1), this.GetIconItem()
            ?.SetUIActive(!t)
    }
    OnViewRecycle() {
        this.fHC.SetUiActive(!1)
    }
    p9_() {
        var e;
        this.Holder.MarkId && 2 === this.Holder.MapType && ((e = LocalStorage_1.LocalStorage.GetPlayer(
                LocalStorageDefine_1.ELocalStoragePlayerKey.MapNPCMarkShowSeq) ?? new Set)
            .has(this.Holder.MarkId) || (this.fHC.PlaySequence(), e.add(this.Holder.MarkId)), LocalStorage_1
            .LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MapNPCMarkShowSeq, e))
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
    SetIcon(e, t) {
        this.SetSpriteByPath(e, this.GetSprite(1), !1, void 0, () => {
            t()
        })
    }
    PlaySequence() {
        this.CRi?.PlayLevelSequenceByName("Start")
    }
}
//# sourceMappingURL=MingSuNpcMarkItemView.js.map
