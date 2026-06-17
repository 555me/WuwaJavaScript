"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ComicPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class ComicPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.rlp = 0, this.olp = 0, this.x5e = [], this.t2e = void 0, this.q1a = void 0,
            this.NextPageDelegate = void 0, this.nlp = () => {
                this.olp + 1 >= this.x5e.length ? this.Complete() : this.NextPageDelegate?.()
            }, this.rZi = () => {
                this.Skip()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.nlp],
            [2, this.rZi]
        ]
    }
    async OnBeforeStartAsync() {
        var i = this.OpenParam,
            i = (this.rlp = i.ComicConfigId, this.t2e = i.OnSkip, this.q1a = i.OnComplete, ConfigManager_1
                .ConfigManager.ComicConfig.GetComicDisplayConfig(this.rlp));
        if (void 0 !== i) {
            var t = [];
            for (const e of i.PrefabList) {
                var s = ConfigManager_1.ConfigManager.ComicConfig.GetComicPrefabConfig(e);
                void 0 !== s && t.push(LguiUtil_1.LguiUtil.LoadPrefabByAsync(s.Path, this.GetItem(0)))
            }
            i = await Promise.all(t);
            this.x5e.push(...i.map(i => i.GetComponentByClass(UE.UIItem.StaticClass()))), this.olp = 0, this
                .x5e[this.olp].SetUIActive(!0);
            for (let i = 1; i < this.x5e.length; i++) this.x5e[i].SetUIActive(!1)
        }
    }
    NextPage() {
        this.olp + 1 >= this.x5e.length || (this.x5e[this.olp].SetUIActive(!1), this.olp++, this.x5e[this.olp]
            .SetUIActive(!0))
    }
    Skip() {
        void 0 !== this.t2e && this.t2e()
    }
    Complete() {
        void 0 !== this.q1a && this.q1a()
    }
}
exports.ComicPanel = ComicPanel;
//# sourceMappingURL=ComicPanel.js.map
