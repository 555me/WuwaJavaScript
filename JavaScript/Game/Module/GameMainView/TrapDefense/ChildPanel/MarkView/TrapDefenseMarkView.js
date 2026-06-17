"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseMarkView = void 0;
const Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
class TrapDefenseMarkView extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.MarkId = 0, this.Hzu = Vector2D_1.Vector2D.Create(0, 0), this.NeedUpdatePositionInner = !
            1, this.MarkId = e
    }
    GetMarkData() {
        return ModelManager_1.ModelManager.TrapDefenseModel.MapData.GetDynamicMarkInfoByMarkId(this.MarkId)
    }
    get NeedUpdatePosition() {
        return this.NeedUpdatePositionInner
    }
    OnTowerDefenseStepUpdate(e) {}
    UpdatePosition(e, t) {
        var r, s = this.GetMarkData();
        void 0 === s || (s = s.UiPosition)
            .IsZero() || (s = Vector2D_1.Vector2D.Create(s.X, s.Y), r = Vector2D_1.Vector2D.Create(), s
                .Multiply(e, r)
                .Subtraction(t, r), this.SetAnchorOffset(r), this.IsShow && this.GetRootItem()
                .SetAlpha(1))
    }
    SetAnchorOffset(e, t) {
        if (!e.Equals(this.Hzu)) {
            var r = this.GetRootItem();
            if (void 0 !== r && r.SetAnchorOffset(e.ToUeVector2D()), void 0 !== t)
                for (const s of t) s.SetAnchorOffset(e.ToUeVector2D());
            this.Hzu.Set(e.X, e.Y)
        }
    }
}
exports.TrapDefenseMarkView = TrapDefenseMarkView;
//# sourceMappingURL=TrapDefenseMarkView.js.map
