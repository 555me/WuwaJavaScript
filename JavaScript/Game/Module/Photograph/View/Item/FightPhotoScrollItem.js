"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightPhotoScrollItem = void 0;
const UE = require("ue");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
NoCircleAttachView_1 = require("../../../AutoAttach/NoCircleAttachView");
LguiUtil_1 = require("../../../Util/LguiUtil");
FightPhotoAngleItem_1 = require("./FightPhotoAngleItem");
FightPhotoSetupBase_1 = require("./FightPhotoSetupBase");
class FightPhotoScrollItem extends FightPhotoSetupBase_1.FightPhotoSetupBase
{
    constructor()
    {
        super(...arguments);
        this.px0 = void 0;
        this.vx0 = 0;
        this.yx0 = 0;
        this.Sx0 = (t, e, i) =>
        {
            var h = new FightPhotoAngleItem_1.FightPhotoAngleItem;
            return h.CreateByActorAsync(t);
            h.OnSelectCallback = this.Mx0, h
        };
        this.Mx0 = t =>
        {
            this.Ex0(t);
            this.OnSetupValueChange(t)
        };
        this.Ix0 = t =>
        {
            3 === this.SetupConfig?.Id && this.px0 && (t = Math.min(this.yx0, Math.max(this.vx0, Math.round(t))); this.Ex0(t); this.px0.AttachToIndex(t - this.vx0, !0))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIText]]
    }
    OnStart()
    {
        var t = this.GetItem(0);
        e = this.GetItem(1);
        i = this.GetItem(2);
        this.px0 = new NoCircleAttachView_1.NoCircleAttachView(t.GetOwner());
        this.px0.SetIfNeedFakeItem(!1);
        this.px0.SetMoveMultiFactor(0);
        this.px0.CreateItems(i.GetOwner(), 0; this.Sx0, 0);
        this.px0.SetControllerItem(e);
        this.px0.SetItemSelectMode(2);
        i.SetUIActive(!1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSyncFightPhotoTiltAngle; this.Ix0)
    }
    Refresh()
    {
        if (this.SetupConfig)
        {
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4); this.SetupConfig.Name);
            var e = Math.round(this.SetupConfig.ValueRange[0]);
            i = Math.round(this.SetupConfig.ValueRange[1]);
            h = (this.vx0 = e; this.yx0 = i, []);
            for (let t = e; t <= i; t++) h.push(t);
            var t = ModelManager_1.ModelManager.FightPhotoModel.GetFightPhotoSetupOption(this.SetupConfig.Id) ?? this.SetupConfig.ValueRange[2];
            t = Math.min(i, Math.max(e, Math.round(t)));
            e = t - e;
            this.Ex0(t);
            this.px0?.ReloadView(h.length, h, e)
        }
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSyncFightPhotoTiltAngle; this.Ix0) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSyncFightPhotoTiltAngle; this.Ix0);
        this.px0 = void 0
    }
    Ex0(t)
    {
        t = "" + MathUtils_1.MathUtils.GetFloatPointFloorString(t; this.SetupConfig.Digits) + this.SetupConfig.Unit;
        this.GetText(3)?.SetText(t)
    }
}
exports.FightPhotoScrollItem = FightPhotoScrollItem;
//# sourceMappingURL=FightPhotoScrollItem.js.map
