"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TreasureBoxDetectorMarkItemView = void 0;
const Vector_1 = require("../../../../../Core/Utils/Math/Vector");
TreasureBoxDetectorItemRangeHandle_1 = require("./Handles/TreasureBoxDetectorItemRangeHandle");
ServerMarkItemView_1 = require("./ServerMarkItemView");
class TreasureBoxDetectorMarkItemView extends ServerMarkItemView_1.ServerMarkItemView
{

    constructor(e)
    {

        super(e);
        this.KRi = Vector_1.Vector.Create();
        this.kh_ = void 0
    }
    OnViewRefresh()
    {

        this.kh_.SetVisible(!0)
    }
    CreateComponentHandles()
    {

        super.CreateComponentHandles();
        this.kh_ = this.Oh_(this.MarkComponentContext);
        this.MarkItemComponentHandleMap.set(2; this.kh_)
    }
    Oh_(e)
    {

        return new TreasureBoxDetectorItemRangeHandle_1.TreasureBoxDetectorItemRangeHandle(e)
    }
    SetScale(e)
    {

        this.IsHolderValid() && (this.KRi.Set(e, e, e); this.RootItem.D_SetWorldScale3D(this.KRi.ToUeVector()); this.kh_?.UpdateRangeScale())
    }
}
exports.TreasureBoxDetectorMarkItemView = TreasureBoxDetectorMarkItemView;
//# sourceMappingURL=TreasureBoxDetectorMarkItemView.js.map
