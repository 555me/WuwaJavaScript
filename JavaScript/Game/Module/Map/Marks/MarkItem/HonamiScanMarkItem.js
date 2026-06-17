"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiScanMarkItem = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ModelManager_1 = require("../../../../Manager/ModelManager");
HonamiScanMarkItemView_1 = require("../MarkItemView/HonamiScanMarkItemView");
ConfigMarkItem_1 = require("./ConfigMarkItem");
class HonamiScanMarkItem extends ConfigMarkItem_1.ConfigMarkItem
{

    constructor(e, t, i, r, a; s = 2)
    {

        super(e, t, i, r, a, s);
        this.InnerView = void 0;
        this.IsDirty = !1;
        this.Kvm = ""
    }
    OnInitialize()
    {

        super.OnInitialize();
        this.yn_();
        this.OCf()
    }
    OnUpdate(e)
    {

        super.OnUpdate(e);
        1 === this.MapType && this.OCf()
    }
    InitIcon()
    {

        this.UpdateIcon()
    }
    UpdateIcon()
    {

        this.Kvm = this.IsLocked ? this.MarkConfig.LockMarkPic : this.MarkConfig.UnlockMarkPic
    }
    GetMarkItemViewType()
    {

        return 29
    }
    CreateView()
    {

        return new HonamiScanMarkItemView_1.HonamiScanMarkItemView(this)
    }
    get IsLocked()
    {

        return ModelManager_1.ModelManager.MapModel.GetHonamiScanMarkInfo(this.MarkId) === Protocol_1.Aki.Protocol.Tom.Proto_MarkDisable
    }
    get IconPath()
    {

        return this.Kvm
    }
    set IconPath(e)
    {

        this.Kvm = e
    }
    GamePlayIsFinish()
    {

        return ModelManager_1.ModelManager.MapModel.GetHonamiScanMarkInfo(this.MarkId) === Protocol_1.Aki.Protocol.Tom.Proto_MarkComplete
    }
    yn_()
    {

        this.MarkItemEntity.GamePlay.GamePlayState = this.GamePlayIsFinish() ? 2 : 0
    }
    OCf()
    {

        this.IsSelectThisFloor = this.GetIsSelectThisFloor()
    }
}
exports.HonamiScanMarkItem = HonamiScanMarkItem;
//# sourceMappingURL=HonamiScanMarkItem.js.map
