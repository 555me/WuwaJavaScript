"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MOTORCYCLE_DIY_DECORATION_PART = exports.MOTORCYCLE_DIY_STICKER_PART = exports.MOTORCYCLE_DIY_NONE_ICON_PATH = exports.MOTORCYCLE_DIY_IMPORT_VIEW_CAMERA_CONFIG_ID = exports.MOTORCYCLE_DIY_ROOT_VIEW_CAMERA_CONFIG_ID = exports.MOTORCYCLE_DIY_TAB_VIEW_CAMERA_CONFIG_ID = exports.MotorcycleDiyPresetData = exports.MotorcycleDiyEditStickerDecoItemData = exports.MotorcycleDiyStickerDecoItemData = exports.MotorcycleDiyEditFrameItemData = exports.MotorcycleDiyFrameItemData = exports.MotorcycleDiyOutlookBoxItemData = void 0;
class MotorcycleDiyOutlookBoxItemData
{

    constructor(t, o, e)
    {

        this.OutlookType = 0;
        this.ItemId = 0;
        this.JumpIndex = -1;
        this.OutlookType = t;
        this.ItemId = o;
        this.JumpIndex = e
    }
}
exports.MotorcycleDiyOutlookBoxItemData = MotorcycleDiyOutlookBoxItemData;
class MotorcycleDiyFrameItemData
{

    constructor()
    {

        this.ItemId = 0;
        this.QualityId = 0;
        this.SortIndex = 0;
        this.IsDefault = !1
    }
}
class MotorcycleDiyEditFrameItemData extends(exports.MotorcycleDiyFrameItemData = MotorcycleDiyFrameItemData)
{

    constructor()
    {

        super(...arguments);
        this.HasChange = !1
    }
}
exports.MotorcycleDiyEditFrameItemData = MotorcycleDiyEditFrameItemData;
class MotorcycleDiyStickerDecoItemData
{

    constructor()
    {

        this.Part = 0;
        this.ItemId = 0;
        this.QualityId = 0;
        this.SortIndex = 0;
        this.IsSticker = !1
    }
}
class MotorcycleDiyEditStickerDecoItemData extends(exports.MotorcycleDiyStickerDecoItemData = MotorcycleDiyStickerDecoItemData)
{

    constructor()
    {

        super(...arguments);
        this.HasChange = !1
    }
}
exports.MotorcycleDiyEditStickerDecoItemData = MotorcycleDiyEditStickerDecoItemData;
class MotorcycleDiyPresetData
{

    constructor()
    {

        this.OfficialId = 0;
        this.CustomId = 0;
        this.Name = "";
        this.SkinId = 0;
        this.FrameId = 0;
        this.StickerIds = [];
        this.DecorateIds = [];
        this.IsCurEquipped = !1
    }
}
exports.MotorcycleDiyPresetData = MotorcycleDiyPresetData;
exports.MOTORCYCLE_DIY_TAB_VIEW_CAMERA_CONFIG_ID = "摩托车自定义界面";
exports.MOTORCYCLE_DIY_ROOT_VIEW_CAMERA_CONFIG_ID = "摩托车贴纸界面";
exports.MOTORCYCLE_DIY_IMPORT_VIEW_CAMERA_CONFIG_ID = "摩托车预设界面";
exports.MOTORCYCLE_DIY_NONE_ICON_PATH = "/Game/Aki/UI/UIResources/Common/Image/Com/T_ComItemNoneIcon.T_ComItemNoneIcon";
exports.MOTORCYCLE_DIY_STICKER_PART = [1, 2, 3];
exports.MOTORCYCLE_DIY_DECORATION_PART = [1, 2];
//# sourceMappingURL=MotorcycleDiyDefine.js.map
