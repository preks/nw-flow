'use client'
import React, { useState } from 'react'
import { Search, Workflow, Inbox, MessageCircle, ChevronDown } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { t } from '@/lib/translations'
import logo from '@/images/nw-logo.svg'

interface HeaderProps {
  currentView: string
  onSearch: (query: string) => void
}

export function Header({ currentView, onSearch }: HeaderProps) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false)

  return (
    <header>
      <div className="flex flex-row items-center justify-between top-0 w-full h-[48px] z-50 px-[20px] border-b border-[#EDEDED] relative bg-[#fff]">
        {/* Left Section - Logo */}
        <div className="flex justify-start items-center min-w-[120px]">
          <div className="flex items-center">
            <div className="py-[12px]">
              <img src={logo} alt="NEWWORK HR Flow" className="h-[14px] w-[120px] object-contain" />
            </div>
          </div>
        </div>

        {/* Center Section - Search Button */}
        <div className="flex-1 flex justify-center items-center">
          <button
            className="w-[219px] h-8 flex items-center rounded-full bg-[#EFEFEF] outline-none hover:bg-[#E5E5E5] transition-colors relative px-3"
            onClick={() => setIsSearchModalOpen(true)}
            onKeyDown={e => e.key === 'Enter' && setIsSearchModalOpen(true)}
          >
            <Search className="w-4 h-4 text-gray-600 mr-2 flex-shrink-0" />
            <div className="text-sm text-[#999999] truncate">
              {t('header.search_placeholder')}
            </div>
          </button>
        </div>

        {/* Right Section - Icons & User Menu */}
        <div className="flex items-center">
          {/* Flows Icon */}
          <div className="ps-[24px]">
            <Workflow
              className="cursor-pointer w-5 h-5 text-gray-700 hover:text-gray-900"
              onClick={() => {
                // Handle flows modal
              }}
            />
          </div>

          {/* Inbox Icon with Badge */}
          <div className="ps-[24px] h-[21px]">
            <div className="relative inline-flex">
              <Inbox className="w-5 h-5 text-gray-700 hover:text-gray-900 cursor-pointer" />
              <span className="absolute -top-2 -right-2 bg-[#C92559] text-white text-[10px] font-medium min-w-[16px] h-[16px] flex items-center justify-center rounded-full px-1">
                3
              </span>
            </div>
          </div>

          {/* Chat Icon */}
          <div className="ps-[30px] h-[20px]">
            <MessageCircle
              className="cursor-pointer w-5 h-5 text-gray-700 hover:text-gray-900"
              onClick={() => {
                // Handle chat toggle
              }}
            />
          </div>

          {/* User Avatar with Dropdown */}
          <div className="ps-[30px]">
            <div className="relative flex flex-col items-center w-9 h-9">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className={`hover:bg-gray-100 flex items-center justify-center w-full h-full rounded-full p-1 ${
                  isUserMenuOpen ? 'bg-gray-100' : ''
                }`}
              >
                <Avatar className="w-7 h-7">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-[#2494CC] text-white text-sm">
                    MW
                  </AvatarFallback>
                </Avatar>
              </button>

              {/* User Menu Dropdown */}
              {isUserMenuOpen && (
                <div
                  className="absolute w-[300px] border-[1px] border-[#EFEFEF] right-[-20px] top-[42px] bg-white text-black z-20 shadow-lg"
                  onMouseLeave={() => setIsUserMenuOpen(false)}
                >
                  <div className="p-5 pb-6">
                    <p className="font-bold text-[14px]">
                      {t('header.active_user')}
                    </p>
                    <p className="font-regular text-[14px] mt-[4px] mb-6">
                      maria.wagner@example.com
                    </p>
                    <a
                      className="text-[14px] flex items-center hover:underline cursor-pointer"
                      onClick={() => {
                        // Navigate to profile
                        setIsUserMenuOpen(false)
                      }}
                    >
                      <ChevronDown className="w-6 rotate-[-90deg]" />
                      <p className="ps-2">My Profile</p>
                    </a>
                  </div>

                  <div className="text-[14px] font-regular p-6 border-t-[1px] border-[#EFEFEF]">
                    <button
                      className="flex items-center cursor-pointer hover:text-gray-700"
                      onClick={() => {
                        // Handle logout
                        setIsUserMenuOpen(false)
                      }}
                    >
                      <div className="w-6 h-6 flex items-center justify-center">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
                        </svg>
                      </div>
                      <p className="ps-[10px]">Logout</p>
                    </button>
                    <a
                      href="#"
                      target="_blank"
                      className="block mt-[0.75rem] underline text-[#0052CC] text-xs"
                    >
                      Data Privacy
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}