"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneGameplayTipGridMonster = exports.SceneGameplayTipGrid = void 0;
const ue_1 = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class SceneGameplayTipGrid extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickPreviewCall = void 0, this.uFo = void 0, this.a_i = !1, this.h_i = [],
            this.aFo = () => {
                this.OnClickPreviewCall?.()
            }
    }
    Initialize(e) {
        this.CreateThenShowByActor(e)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, ue_1.UIItem],
            [2, ue_1.UIItem],
            [0, ue_1.UIText],
            [3, ue_1.UIButtonComponent],
            [4, ue_1.UIItem]
        ], this.BtnBindInfo = [
            [3, this.aFo]
        ]
    }
    OnStart() {
        this.GetItem(2)
            .SetUIActive(!1)
    }
    OnBeforeDestroy() {
        this.h_i.length = 0, this.OnClickPreviewCall = void 0
    }
    Refresh(e, i, t = !1, s = !1, r = !1) {
        this.uFo = e, t ? this.cFo(i) : this.qEi(i), this.GetItem(4)
            ?.SetUIActive(r), this.Yli(s)
    }
    SetBtnPreviewVisible(e) {
        this.GetButton(3)
            .RootUIComp.SetUIActive(e)
    }
    Yli(t = !1) {
        this.a_i = !!this.uFo && 0 < this.uFo.size;
        let s = 0;
        if (this.a_i) {
            var r = this.GetItem(2)
                .GetOwner(),
                a = this.GetItem(1);
            let i = 0;
            for (const h of this.uFo) {
                let e = this.h_i[i];
                e || ((e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid)
                        .Initialize(LguiUtil_1.LguiUtil.DuplicateActor(r, a)), this.h_i.push(e)), this
                    .OnRefreshItemGrid(e, h[0], h[1], t), e.SetActive(!0), i++
            }
            s = this.uFo.size
        }
        for (let e = s; e < this.h_i.length; ++e) this.h_i[e].SetActive(!1)
    }
    OnRefreshItemGrid(e, i, t, s = !1) {
        e.RefreshByConfigId(i, t, void 0, s)
    }
    qEi(e) {
        LguiUtil_1.LguiUtil.SetLocalText(this.GetText(0), e)
    }
    cFo(e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e)
    }
}
class SceneGameplayTipGridMonster extends(exports.SceneGameplayTipGrid = SceneGameplayTipGrid) {
    OnRefreshItemGrid(e, i, t, s = 0) {
        e.ApplyPropSmallItemGrid({
                Data: i,
                Type: 4,
                IconPath: ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemById(i)
                    .Icon
            }), e.SetAllowClickBack(!1), e.GetItemGridExtendToggle()
            ?.SetToggleStateForce(2, !1)
    }
}
exports.SceneGameplayTipGridMonster = SceneGameplayTipGridMonster;
//# sourceMappingURL=SceneGameplayTipGrid.js.map
