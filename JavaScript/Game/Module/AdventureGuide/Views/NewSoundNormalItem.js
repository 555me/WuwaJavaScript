"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewSoundNormalItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    NewSoundNormaPhantomItem_1 = require("./NewSoundNormaPhantomItem");
class NewSoundNormalItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(), this.B8e = void 0, this.b8e = () => new NewSoundNormaPhantomItem_1.NewSoundNormaPhantomItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIVerticalLayout],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ]
    }
    OnStart() {
        this.B8e = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), this.b8e)
    }
    Update(t) {
        var i = t.DetectRecordData,
            a = this.GetText(0),
            a = (LguiUtil_1.LguiUtil.SetLocalTextNew(a, i.Conf.Name), this.GetTexture(1)),
            r = this.GetText(2);
        if (this.Co_(t), 63 === i.Conf.Secondary || 64 === i.Conf.Secondary) {
            var t = ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByRecord(i
                .SilentAreaDetectionRecord);
            let e = [0, 0];
            (e = t ? (t = ModelManager_1.ModelManager.AdventureGuideModel.GetPreOpenDetectionConf(i.Conf.Id, i
                        .Type, i.Conf.PreOpenId), ModelManager_1.ModelManager.AdventureGuideModel
                    .GetNightMarePreOpenTarget(t.InstanceID)) : ModelManager_1.ModelManager.AdventureGuideModel
                .GetNightMareTarget(i.SilentAreaDetectionRecord?.Conf?.MapId, i.SilentAreaDetectionRecord?.Conf
                    ?.LevelPlayList?.[0]))[1] < 0 ? r?.SetText("") : LguiUtil_1.LguiUtil.SetLocalTextNew(r,
                "NightMareLeftTimes", e[0], e[1]), this.SetTextureShowUntilLoaded(i.Conf.BigIcon, a)
        } else {
            t = ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByData(i);
            if (i.IsLock && !t) return this.SetTextureShowUntilLoaded(i.Conf.LockBigIcon, a), LguiUtil_1
                .LguiUtil.SetLocalTextNew(r, i.Conf.AttributesDescriptionUnlock), void this.B8e?.SetActive(!
                    1);
            this.SetTextureShowUntilLoaded(i.Conf.BigIcon, a), LguiUtil_1.LguiUtil.SetLocalTextNew(r, i.Conf
                .InstanceSubTypeDescription)
        }
        this.GetItem(6)
            ?.SetUIActive(0 === (r?.text?.length ?? 0)), 22 === i.Conf.Secondary && i.Conf.PhantomId && 0 !== i
            .Conf.PhantomId.length ? (this.B8e?.SetActive(!0), this.B8e?.RefreshByData(i.Conf.PhantomId)) : this
            .B8e?.SetActive(!1)
    }
    Co_(e) {
        e = e.TracingList?.includes(e.DetectRecordData.Conf.Id) ?? !1;
        this.GetItem(5)
            ?.SetUIActive(e)
    }
}
exports.NewSoundNormalItem = NewSoundNormalItem;
//# sourceMappingURL=NewSoundNormalItem.js.map
