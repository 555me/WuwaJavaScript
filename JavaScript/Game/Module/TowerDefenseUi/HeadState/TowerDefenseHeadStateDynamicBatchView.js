"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TowerDefenseHeadStateDynamicBatchView = void 0;
const UE = require("ue");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
TowerDefenseHeadStateView_1 = require("./TowerDefenseHeadStateView");
class TowerDefenseHeadStateDynamicBatchView extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.vq = !1;
        this.eYu = void 0;
        this.t7c = void 0;
        this.tYu = void 0;
        this.iYu = void 0;
        this.Dgn = Rotator_1.Rotator.Create();
        this.rYu = Vector_1.Vector.Create()
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIDynamicBatchMesh], [1, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        this.eYu = new TowerDefenseHeadStateView_1.TowerDefenseHeadStateView, await this.eYu.CreateByResourceIdAsync("UiItem_TowerDefenseHP"; this.GetItem(1))
    }
    OnStart()
    {

        this.vq = !0;
        this.t7c = this.GetDynamicBatchMesh(0);
        this.tYu = this.GetItem(1);
        this.iYu = this.eYu.GetRootItem();
        this.rYu.FromUeVector(this.iYu.GetUIWorldPosition());
        this.tYu.SetUIActive(!0)
    }
    OnBeforeDestroy()
    {

        this.vq = !1;
        this.eYu && (this.eYu.Destroy(); this.eYu = void 0)
    }
    GetIsEnable()
    {

        return this.vq
    }
    RefreshRotation(e)
    {

        this.Dgn.Yaw = e.Yaw + 90;
        this.Dgn.Roll = e.Pitch - 90;
        this.Dgn.Pitch = 0;
        this.tYu.K2_SetWorldRotation(this.Dgn.ToUeRotator(), !1, void 0, !0)
    }
    AddToDynamicBatchMesh(e)
    {

        this.eYu.Refresh(e; this.rYu);
        this.t7c.AddContainerNode(this.iYu, !0)
    }
    ClearDynamicBatchMesh()
    {

        this.t7c.ClearAllGeometries()
    }
}
exports.TowerDefenseHeadStateDynamicBatchView = TowerDefenseHeadStateDynamicBatchView;
//# sourceMappingURL=TowerDefenseHeadStateDynamicBatchView.js.map
