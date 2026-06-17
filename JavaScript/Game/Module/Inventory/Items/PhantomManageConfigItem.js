"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomManageConfigItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class PhantomManageConfigItem extends GridProxyAbstract_1.GridProxyAbstract {
        constructor() {
            super(...arguments), this.Pe = void 0, this.fLt = void 0, this.kqu = () => {
                this.Pe && PhantomManageConfigItem.CallbackBtnSelect && PhantomManageConfigItem
                    .CallbackBtnSelect(this.Pe)
            }, this.Oqu = () => {
                var t;
                return !(!this.Pe || !PhantomManageConfigItem.ViewModel) && (t = PhantomManageConfigItem
                        .ViewModel.GetSelectConfig())
                    .GetIndex() === this.Pe.GetIndex() && this.Pe.GetType() === t.GetType()
            }
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UIText],
                [1, UE.UIText],
                [2, UE.UISprite],
                [3, UE.UIExtendToggle]
            ], this.BtnBindInfo = [
                [3, this.kqu]
            ]
        }
        OnStart() {
            this.GetExtendToggle(3)
                .CanExecuteChange.Bind(() => {
                    return 1 !== this.GetExtendToggle(3)
                        .GetToggleState() || !this.Oqu()
                }), this.fLt = this.GetRootActor()
                .GetComponentByClass(UE.LGUICanvas.StaticClass())
        }
        Refresh(t, i, e) {
            t.SetDisplayIndex(this.DisplayIndex);
            var s = (this.Pe = t)
                .GetIndexString(),
                s = (this.GetText(0)
                    .SetText(s), this.GetText(1)
                    .SetText(t.GetName()), this.GetSprite(2)
                    .SetUIActive(t.GetIsOn()), this.Oqu()),
                t = s ? 1 : 0,
                h = this.yHu();
            this.GetExtendToggle(3)
                .SetToggleState(t), this.GetExtendToggle(3)
                .SetSelfInteractive(!h), this.GetRootItem()
                .SetBubbleUpToParent(!h), this.fLt.SetSortOrder(s && h ? 1 : 0, !0)
        }
        GetKey(t, i) {
            return t.GetIndex()
        }
        yHu() {
            return !(!this.Pe || !PhantomManageConfigItem.ViewModel) && PhantomManageConfigItem.ViewModel
                .GetEditState()
        }
    }(exports.PhantomManageConfigItem = PhantomManageConfigItem)
    .CallbackBtnSelect = void 0, PhantomManageConfigItem.ViewModel = void 0;
//# sourceMappingURL=PhantomManageConfigItem.js.map
