"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MascotCollectBookInfoItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    MascotCollectBookMascotToggle_1 = require("./MascotCollectBookMascotToggle");
class MascotCollectBookInfoItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.b5d = void 0, this.R5d = void 0, this.cJd = [], this.w5d = void 0, this.L5d =
            () => {
                var t = new MascotCollectBookMascotToggle_1.MascotCollectBookMascotToggle;
                return t.BindMascotToggleClick(this.w5d), this.cJd.push(t), t
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.R5d = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), this.L5d)
    }
    Refresh(t, e, o) {
        this.b5d = t, this.sbi()
    }
    sbi() {
        var t = this.b5d.AreaData,
            e = t.IsAreaUnlock;
        this.GetItem(3)
            .SetUIActive(!e), this.R5d.GetRootUiItem()
            .SetUIActive(e), e ? (this.GetText(0)
                .ShowTextNew(t.Name), e = this.b5d.MascotDataList, this.GetItem(3)
                .SetActive(0 === e.length), this.R5d.RefreshByData(e)) : this.GetText(0)
            .SetText("???")
    }
    GetMascotToggleList() {
        return this.cJd
    }
    BindMascotToggleClick(t) {
        this.w5d = t
    }
}
exports.MascotCollectBookInfoItem = MascotCollectBookInfoItem;
//# sourceMappingURL=MascotCollectBookInfoItem.js.map
